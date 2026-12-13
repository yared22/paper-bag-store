import { computed, watch } from 'vue'
import { products } from '~/data/products'
import type { Product } from '~/data/products'

// Cart stores only product IDs + quantities — product details always
// come from the centralized catalog in ~/data/products.
export interface CartLineItem {
  id: number
  quantity: number
}

export interface CartLine {
  product: Product
  quantity: number
  /** quantity * unit price, in ETB */
  subtotal: number
}

const STORAGE_KEY = 'paper-bag-cart'

const productById = new Map(products.map((p) => [p.id, p]))

const isValidItem = (value: unknown): value is CartLineItem => {
  if (typeof value !== 'object' || value === null) return false
  const item = value as Record<string, unknown>
  return (
    typeof item.id === 'number' &&
    Number.isInteger(item.id) &&
    productById.has(item.id) &&
    productById.get(item.id)!.available &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  )
}

const loadStoredCart = (): CartLineItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    // Merge duplicate IDs and drop anything invalid or unavailable.
    const merged = new Map<number, number>()
    for (const entry of parsed) {
      if (!isValidItem(entry)) continue
      merged.set(entry.id, (merged.get(entry.id) ?? 0) + entry.quantity)
    }
    return [...merged.entries()].map(([id, quantity]) => ({ id, quantity }))
  } catch {
    return []
  }
}

export const useCart = () => {
  // SSR-safe shared state: empty on the server, hydrated on the client.
  const items = useState<CartLineItem[]>('cart', () => [])
  const hydrated = useState<boolean>('cart-hydrated', () => false)

  if (import.meta.client && !hydrated.value) {
    hydrated.value = true
    items.value = loadStoredCart()
  }

  if (import.meta.client) {
    watch(
      items,
      (value) => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
        } catch {
          // Storage unavailable (private mode, quota) — cart still works in memory.
        }
      },
      { deep: true }
    )
  }

  /** Cart lines joined with authoritative product data; unavailable products are excluded. */
  const lines = computed<CartLine[]>(() =>
    items.value
      .map((item) => {
        const product = productById.get(item.id)
        if (!product || !product.available) return null
        return { product, quantity: item.quantity, subtotal: product.price * item.quantity }
      })
      .filter((line): line is CartLine => line !== null)
  )

  const totalQuantity = computed(() => lines.value.reduce((sum, l) => sum + l.quantity, 0))
  const subtotal = computed(() => lines.value.reduce((sum, l) => sum + l.subtotal, 0))

  const addToCart = (id: number, quantity = 1) => {
    const product = productById.get(id)
    if (!product || !product.available || !Number.isInteger(quantity) || quantity < 1) return

    const existing = items.value.find((item) => item.id === id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ id, quantity })
    }
  }

  const setQuantity = (id: number, quantity: number) => {
    const index = items.value.findIndex((item) => item.id === id)
    if (index === -1) return
    if (!Number.isInteger(quantity) || quantity < 1) {
      items.value.splice(index, 1)
      return
    }
    items.value[index]!.quantity = quantity
  }

  /** Decreasing to zero removes the item — simplest intuitive behavior. */
  const decreaseQuantity = (id: number) => {
    const item = items.value.find((i) => i.id === id)
    if (!item) return
    if (item.quantity <= 1) {
      removeFromCart(id)
    } else {
      item.quantity -= 1
    }
  }

  const increaseQuantity = (id: number) => {
    const item = items.value.find((i) => i.id === id)
    if (item) item.quantity += 1
  }

  const removeFromCart = (id: number) => {
    const index = items.value.findIndex((item) => item.id === id)
    if (index !== -1) items.value.splice(index, 1)
  }

  const clearCart = () => {
    items.value = []
  }

  return {
    items,
    hydrated,
    lines,
    totalQuantity,
    subtotal,
    addToCart,
    setQuantity,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  }
}
