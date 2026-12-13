import { products } from '../../app/data/products'
import type { Product } from '../../app/data/products'

// Order submission endpoint — validates the order against the centralized
// product catalog and forwards it to the seller via Telegram.
// Telegram credentials live in private runtimeConfig (server-only).

interface OrderItemInput {
  id: number
  quantity: number
}

interface OrderBody {
  customer?: { name?: unknown; phone?: unknown }
  items?: unknown
}

const MAX_NAME_LENGTH = 100
const MAX_PHONE_LENGTH = 30
const MAX_ORDER_LINES = 100
const MAX_ITEM_QUANTITY = 999
const MAX_MESSAGE_LENGTH = 4000 // Telegram limit is 4096

const productById = new Map<number, Product>(products.map((p) => [p.id, p]))

const badRequest = (message: string) =>
  createError({ statusCode: 400, statusMessage: message })

const serverError = (message: string) =>
  createError({ statusCode: 500, statusMessage: message })

const isValidPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  return /^\+?[0-9][0-9\s-]*$/.test(phone) && digits.length >= 9 && digits.length <= 15
}

const parseCustomer = (body: OrderBody) => {
  const name = typeof body.customer?.name === 'string' ? body.customer.name.trim() : ''
  const phone = typeof body.customer?.phone === 'string' ? body.customer.phone.trim() : ''

  if (!name) throw badRequest('Customer name is required.')
  if (name.length > MAX_NAME_LENGTH) throw badRequest('Customer name is too long.')
  if (!phone) throw badRequest('Phone number is required.')
  if (phone.length > MAX_PHONE_LENGTH || !isValidPhone(phone)) {
    throw badRequest('Please enter a valid phone number.')
  }
  return { name, phone }
}

const parseItems = (raw: unknown) => {
  if (!Array.isArray(raw) || raw.length === 0) {
    throw badRequest('Your cart is empty.')
  }
  if (raw.length > MAX_ORDER_LINES) {
    throw badRequest('Order contains too many items.')
  }

  // Merge duplicate product IDs, then validate each line.
  const merged = new Map<number, number>()
  for (const entry of raw as OrderItemInput[]) {
    const id = entry?.id
    const quantity = entry?.quantity
    if (typeof id !== 'number' || !Number.isInteger(id)) {
      throw badRequest('Invalid product in order.')
    }
    if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) {
      throw badRequest('Invalid quantity for a product.')
    }
    merged.set(id, (merged.get(id) ?? 0) + quantity)
  }

  const lines = [...merged.entries()].map(([id, quantity]) => {
    const product = productById.get(id)
    if (!product) throw badRequest(`Unknown product (ID ${id}).`)
    if (!product.available) throw badRequest(`"${product.name}" is currently unavailable.`)
    if (quantity > MAX_ITEM_QUANTITY) {
      throw badRequest(`Quantity for "${product.name}" is too large.`)
    }
    return { product, quantity, subtotal: product.price * quantity }
  })

  return lines
}

const formatOrderMessage = (
  customer: { name: string; phone: string },
  lines: { product: Product; quantity: number; subtotal: number }[]
) => {
  const totalQuantity = lines.reduce((sum, l) => sum + l.quantity, 0)
  const grandTotal = lines.reduce((sum, l) => sum + l.subtotal, 0)
  const formatETB = (n: number) => `ETB ${n.toLocaleString('en-US')}`

  const itemLines = lines.map(
    (l, i) =>
      `${i + 1}. ${l.product.name}\n   ${l.quantity} × ${formatETB(l.product.price)} = ${formatETB(l.subtotal)}`
  )

  return [
    '🛍 New Order — Paper Bag Store',
    '',
    `Customer: ${customer.name}`,
    `Phone: ${customer.phone}`,
    '',
    'Items:',
    ...itemLines,
    '',
    `Total items: ${totalQuantity}`,
    `Grand total: ${formatETB(grandTotal)}`
  ].join('\n')
}

export default defineEventHandler(async (event) => {
  if (event.method !== 'POST') {
    throw createError({ statusCode: 405, statusMessage: 'Method not allowed.' })
  }

  const body = (await readBody<OrderBody>(event)) ?? {}
  const customer = parseCustomer(body)
  const lines = parseItems(body.items)

  const message = formatOrderMessage(customer, lines)
  if (message.length > MAX_MESSAGE_LENGTH) {
    throw badRequest('Order is too large to submit.')
  }

  const config = useRuntimeConfig()
  const botToken = config.telegramBotToken
  const chatId = config.telegramChatId

  if (!botToken || !chatId) {
    // Do not leak configuration details to the client.
    throw serverError('Order service is not configured yet. Please try again later.')
  }

  let response: { ok?: boolean; description?: string } | undefined
  try {
    response = await $fetch<{ ok?: boolean; description?: string }>(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        body: {
          chat_id: chatId,
          text: message,
          disable_web_page_preview: true
        }
      }
    )
  } catch {
    // Never surface the request URL — it contains the bot token.
    console.error('Telegram request failed (network/HTTP error).')
    throw serverError('Could not reach the ordering service. Please try again.')
  }

  if (!response?.ok) {
    // Telegram returned an API-level error — log detail server-side only.
    console.error('Telegram API error:', response?.description)
    throw serverError('Could not deliver your order. Please try again.')
  }

  return { ok: true }
})
