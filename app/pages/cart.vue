<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCart } from '~/composables/useCart'
import { usePageSeo } from '~/composables/usePageSeo';

const {
  hydrated,
  lines,
  totalQuantity,
  subtotal,
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
  removeFromCart,
  clearCart
} = useCart()

usePageSeo({
  title: 'Shopping Cart | Brana Printing and Packaging',
  description:
    'Review the paper bags and food packaging products in your cart and send your order details to Brana Printing and Packaging in Addis Ababa, Ethiopia.',
  path: '/cart',
  noIndex: true
})

const formatPrice = (price: number) => `ETB ${price.toLocaleString('en-US')}`

const confirmClear = ref(false)
let clearTimer: ReturnType<typeof setTimeout> | undefined

const handleClearCart = () => {
  if (!confirmClear.value) {
    confirmClear.value = true
    clearTimeout(clearTimer)
    clearTimer = setTimeout(() => {
      confirmClear.value = false
    }, 3000)
    return
  }
  clearCart()
  confirmClear.value = false
}

// --- Order submission ---
const customerName = ref('')
const customerPhone = ref('')
const fieldErrors = ref<{ name?: string; phone?: string }>({})
const submitting = ref(false)
const submitError = ref('')
const orderSuccess = ref(false)

const isValidPhone = (phone: string) => {
  const digits = phone.replace(/\D/g, '')
  return /^\+?[0-9][0-9\s-]*$/.test(phone) && digits.length >= 9 && digits.length <= 15
}

const validateCustomer = () => {
  const errors: { name?: string; phone?: string } = {}
  const name = customerName.value.trim()
  const phone = customerPhone.value.trim()

  if (!name) errors.name = 'Please enter your name.'
  else if (name.length > 100) errors.name = 'Name is too long.'
  if (!phone) errors.phone = 'Please enter your phone number.'
  else if (!isValidPhone(phone)) errors.phone = 'Please enter a valid phone number.'

  fieldErrors.value = errors
  return Object.keys(errors).length === 0
}

const updateQuantity = (id: number, event: Event) => {
  const input = event.target as HTMLInputElement
  const quantity = Number.parseInt(input.value, 10)
  if (Number.isInteger(quantity) && quantity >= 1) {
    setQuantity(id, quantity)
  } else {
    const line = lines.value.find((l) => l.product.id === id)
    input.value = String(line?.quantity ?? 1)
  }
}

const submitOrder = async () => {
  submitError.value = ''
  orderSuccess.value = false
  if (!validateCustomer() || lines.value.length === 0 || submitting.value) return

  submitting.value = true
  try {
    await $fetch('/api/send-order', {
      method: 'POST',
      body: {
        customer: {
          name: customerName.value.trim(),
          phone: customerPhone.value.trim()
        },
        items: lines.value.map((line) => ({
          id: line.product.id,
          quantity: line.quantity
        }))
      }
    })

    // Only clear after the server confirms Telegram delivery.
    orderSuccess.value = true
    clearCart()
    customerName.value = ''
    customerPhone.value = ''
  } catch (error) {
    const err = error as { data?: { statusMessage?: string }; statusMessage?: string }
    submitError.value =
      err?.data?.statusMessage ||
      err?.statusMessage ||
      'Something went wrong while sending your order. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-2xl">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-olive">
        Your Selection
      </p>
      <h1 class="mt-3 font-serif text-4xl font-semibold text-brand-dark sm:text-5xl">
        Shopping Cart
      </h1>
      <p class="mt-4 text-lg text-brand-brown/70" aria-live="polite">
        {{ totalQuantity }} {{ totalQuantity === 1 ? 'item' : 'items' }} in your cart
      </p>
    </div>

    <!-- Order success -->
    <div
      v-if="orderSuccess"
      class="mt-8 flex items-start gap-3 rounded-2xl border border-brand-olive/40 bg-brand-olive/10 px-5 py-4"
      role="status"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="mt-0.5 h-5 w-5 shrink-0 text-brand-olive" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
      </svg>
      <div>
        <p class="font-semibold text-brand-dark">Order submitted!</p>
        <p class="mt-0.5 text-sm text-brand-brown/70">
          Thank you — the seller has received your order via Telegram and will
          contact you shortly.
        </p>
      </div>
    </div>

    <!-- Loading skeleton while cart hydrates from localStorage -->
    <div v-if="!hydrated" class="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] xl:grid-cols-[minmax(0,1fr)_38rem]" aria-hidden="true">
      <div class="space-y-6">
        <div class="space-y-4">
          <div
            v-for="n in 2"
            :key="n"
            class="flex gap-4 rounded-2xl border border-brand-brown/10 bg-white p-4 shadow-card sm:gap-6 sm:p-5"
          >
            <div class="h-24 w-24 shrink-0 animate-pulse rounded-xl bg-cream-beige sm:h-28 sm:w-28 xl:h-32 xl:w-32" />
            <div class="flex flex-1 flex-col justify-between gap-4">
              <div class="space-y-2">
                <div class="h-5 w-2/3 animate-pulse rounded-full bg-cream-beige" />
                <div class="h-3 w-1/3 animate-pulse rounded-full bg-cream-beige" />
                <div class="h-4 w-1/4 animate-pulse rounded-full bg-cream-beige" />
              </div>
              <div class="flex items-center justify-between">
                <div class="h-9 w-32 animate-pulse rounded-full bg-cream-beige" />
                <div class="h-5 w-20 animate-pulse rounded-full bg-cream-beige" />
              </div>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-brand-brown/10 bg-white p-6 shadow-card">
          <div class="h-6 w-32 animate-pulse rounded-full bg-cream-beige" />
          <div class="mt-5 space-y-3">
            <div class="h-4 w-full animate-pulse rounded-full bg-cream-beige" />
            <div class="h-4 w-full animate-pulse rounded-full bg-cream-beige" />
            <div class="h-5 w-full animate-pulse rounded-full bg-cream-beige" />
          </div>
        </div>
      </div>
      <div class="space-y-4 rounded-2xl border border-brand-brown/10 bg-white p-6 shadow-card">
        <div class="h-6 w-32 animate-pulse rounded-full bg-cream-beige" />
        <div class="h-4 w-2/3 animate-pulse rounded-full bg-cream-beige" />
        <div class="space-y-3 pt-2">
          <div class="h-10 w-full animate-pulse rounded-xl bg-cream-beige" />
          <div class="h-10 w-full animate-pulse rounded-xl bg-cream-beige" />
          <div class="h-11 w-full animate-pulse rounded-full bg-cream-beige" />
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-else-if="lines.length === 0"
      class="mt-12 rounded-3xl border border-dashed border-brand-brown/20 bg-white/60 px-6 py-20 text-center"
    >
      <span class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream-beige text-brand-brown">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="h-8 w-8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9Z" />
        </svg>
      </span>
      <h2 class="mt-6 font-serif text-2xl font-semibold text-brand-dark">Your cart is empty</h2>
      <p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-brown/70">
        Browse our collection of kraft, white, shopping and gift paper bags and
        add the ones you love.
      </p>
      <NuxtLink
        to="/products"
        class="mt-8 inline-block rounded-full bg-brand-brown px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-dark"
      >
        Continue Shopping
      </NuxtLink>
    </div>

    <div v-else class="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_26rem] xl:grid-cols-[minmax(0,1fr)_38rem]" aria-label="Cart contents">
      <div class="space-y-6">
      <!-- Cart items -->
      <ul class="space-y-4" aria-label="Cart items">
        <li
          v-for="line in lines"
          :key="line.product.id"
          class="flex gap-4 rounded-2xl border border-brand-brown/10 bg-white p-4 shadow-card sm:gap-6 sm:p-5"
        >
          <NuxtLink
            :to="`/products`"
            class="shrink-0"
            :aria-label="`View ${line.product.name}`"
          >
            <img
              :src="line.product.image"
              :alt="line.product.imageAlt"
              class="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28 xl:h-32 xl:w-32"
              loading="lazy"
            >
          </NuxtLink>

          <div class="flex min-w-0 flex-1 flex-col">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <NuxtLink
                  to="/products"
                  class="font-serif text-lg font-semibold text-brand-brown hover:text-brand-dark"
                >
                  {{ line.product.name }}
                </NuxtLink>
                <p class="mt-0.5 text-xs uppercase tracking-wider text-brand-olive">
                  {{ line.product.category }}
                </p>
                <p class="mt-1 text-sm text-brand-brown/70">
                  {{ formatPrice(line.product.price) }} each
                </p>
              </div>
              <button
                type="button"
                class="shrink-0 rounded-full p-2 text-brand-brown/50 transition-colors hover:bg-cream-beige hover:text-brand-dark"
                :aria-label="`Remove ${line.product.name} from cart`"
                @click="removeFromCart(line.product.id)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div class="mt-auto flex items-center justify-between pt-4">
              <!-- Quantity stepper -->
              <div class="flex items-center rounded-full border border-brand-brown/20">
                <button
                  type="button"
                  class="flex h-9 w-9 items-center justify-center rounded-l-full text-brand-brown transition-colors hover:bg-cream-beige disabled:opacity-40"
                  :aria-label="`Decrease quantity of ${line.product.name}`"
                  @click="decreaseQuantity(line.product.id)"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
                    <path stroke-linecap="round" d="M5 12h14" />
                  </svg>
                </button>
                <input
                  type="number"
                  min="1"
                  step="1"
                  inputmode="numeric"
                  :value="line.quantity"
                  :aria-label="`Quantity of ${line.product.name}`"
                  class="w-12 bg-transparent text-center text-sm font-semibold text-brand-dark focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  @change="updateQuantity(line.product.id, $event)"
                  @keydown.enter="($event.target as HTMLInputElement).blur()"
                >
                <button
                  type="button"
                  class="flex h-9 w-9 items-center justify-center rounded-r-full text-brand-brown transition-colors hover:bg-cream-beige"
                  :aria-label="`Increase quantity of ${line.product.name}`"
                  @click="increaseQuantity(line.product.id)"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
                    <path stroke-linecap="round" d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>

              <p class="font-serif text-lg font-semibold text-brand-dark">
                {{ formatPrice(line.subtotal) }}
              </p>
            </div>
          </div>
        </li>
      </ul>

      <NuxtLink
        v-if="lines.length < 3"
        to="/products"
        class="flex items-center justify-center gap-3 rounded-2xl border border-dashed border-brand-brown/25 bg-white/60 px-6 py-5 transition-colors hover:border-brand-olive hover:bg-white"
      >
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-beige text-brand-brown">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4" aria-hidden="true">
            <path stroke-linecap="round" d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span class="text-left">
          <span class="block text-sm font-semibold text-brand-brown">Add another product</span>
          <span class="block text-xs text-brand-brown/60">Browse the collection to complete your order</span>
        </span>
      </NuxtLink>
      </div>

      <!-- Order summary + customer details -->
      <section class="self-start rounded-2xl border border-brand-brown/20 bg-white shadow-card lg:sticky lg:top-24" aria-labelledby="customer-details-heading">
        <div class="flex flex-col xl:flex-row">
        <div class="p-6 xl:flex xl:w-1/2 xl:flex-col">
          <h2 class="font-serif text-xl font-semibold text-brand-dark">Order Summary</h2>

          <dl class="mt-5 space-y-3 text-sm">
            <div class="flex justify-between text-brand-brown/80">
              <dt>Items</dt>
              <dd class="font-medium text-brand-dark">{{ totalQuantity }}</dd>
            </div>
            <div class="flex justify-between text-brand-brown/80">
              <dt>Subtotal</dt>
              <dd class="font-medium text-brand-dark">{{ formatPrice(subtotal) }}</dd>
            </div>
            <div class="flex justify-between border-t border-brand-brown/10 pt-3 text-base font-semibold text-brand-dark">
              <dt>Total</dt>
              <dd>{{ formatPrice(subtotal) }}</dd>
            </div>
          </dl>

          <p class="mt-4 text-xs leading-relaxed text-brand-brown/60">
            Prices are shown in Ethiopian Birr (ETB). Shipping and customization
            will be confirmed when you place your order.
          </p>

          <div class="mt-6 space-y-3 xl:mt-auto xl:pt-6">
            <NuxtLink
              to="/products"
              class="block rounded-full border border-brand-brown/30 py-2.5 text-center text-sm font-semibold text-brand-brown transition-colors hover:border-brand-brown"
            >
              Continue Shopping
            </NuxtLink>
            <button
              type="button"
              class="flex w-full items-center justify-center gap-1.5 rounded-full border border-brand-brown/25 bg-cream-beige/70 py-2.5 text-sm font-semibold text-brand-brown transition-colors"
              :class="
                confirmClear
                  ? 'border-red-800 bg-red-800 text-white'
                  : 'hover:border-red-800/50 hover:bg-red-800/10 hover:text-red-800'
              "
              @click="handleClearCart"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-4 w-4" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-10.348 0c.34-.059.68-.114 1.022-.165m-5.128 3.21l.888 10.936a2 2 0 001.986 1.864h7.664a2 2 0 001.986-1.864l.888-10.936M6.75 6.75V4.5A2.25 2.25 0 019 2.25h6a2.25 2.25 0 012.25 2.25v2.25" />
              </svg>
              {{ confirmClear ? 'Tap again to confirm' : 'Clear cart' }}
            </button>
          </div>
        </div>

        <div class="border-t border-brand-brown/30 p-6 xl:w-1/2 xl:border-l xl:border-t-0">
        <h2 id="customer-details-heading" class="font-serif text-xl font-semibold text-brand-dark">
          Final Step
        </h2>
        <p class="mt-1 text-sm text-brand-brown/60">
          We'll receive your order and get back to you shortly.
        </p>

        <form class="mt-5 space-y-4" novalidate @submit.prevent="submitOrder">
          <div>
            <label for="customer-name" class="mb-1.5 block text-sm font-medium text-brand-brown">
              Full name <span class="text-brand-olive">*</span>
            </label>
            <input
              id="customer-name"
              v-model="customerName"
              type="text"
              autocomplete="name"
              placeholder="e.g. Abebe Kebede"
              class="w-full rounded-xl border bg-cream-light/60 px-4 py-2.5 text-sm text-brand-dark placeholder:text-brand-brown/40 focus:outline-none"
              :class="fieldErrors.name ? 'border-red-700 focus:ring-2 focus:ring-red-700/30' : 'border-brand-brown/20 focus:border-brand-olive focus:ring-2 focus:ring-brand-olive/30'"
              :aria-invalid="!!fieldErrors.name"
              :aria-describedby="fieldErrors.name ? 'customer-name-error' : undefined"
            >
            <p v-if="fieldErrors.name" id="customer-name-error" class="mt-1 text-xs text-red-700" role="alert">
              {{ fieldErrors.name }}
            </p>
          </div>

          <div>
            <label for="customer-phone" class="mb-1.5 block text-sm font-medium text-brand-brown">
              Phone number <span class="text-brand-olive">*</span>
            </label>
            <input
              id="customer-phone"
              v-model="customerPhone"
              type="tel"
              autocomplete="tel"
              placeholder="e.g. 0912 345 678"
              class="w-full rounded-xl border bg-cream-light/60 px-4 py-2.5 text-sm text-brand-dark placeholder:text-brand-brown/40 focus:outline-none"
              :class="fieldErrors.phone ? 'border-red-700 focus:ring-2 focus:ring-red-700/30' : 'border-brand-brown/20 focus:border-brand-olive focus:ring-2 focus:ring-brand-olive/30'"
              :aria-invalid="!!fieldErrors.phone"
              :aria-describedby="fieldErrors.phone ? 'customer-phone-error' : undefined"
            >
            <p v-if="fieldErrors.phone" id="customer-phone-error" class="mt-1 text-xs text-red-700" role="alert">
              {{ fieldErrors.phone }}
            </p>
          </div>

          <p v-if="submitError" class="rounded-xl bg-red-800/10 px-4 py-3 text-sm text-red-800" role="alert">
            {{ submitError }}
          </p>

          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-full bg-brand-olive py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="submitting || lines.length === 0"
          >
            <svg
              v-if="submitting"
              viewBox="0 0 24 24"
              fill="none"
              class="h-4 w-4 animate-spin"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="3" opacity="0.3" />
              <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
            </svg>
            <svg
              v-else
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              class="h-4 w-4"
              aria-hidden="true"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m22 2-7 20-4-9-9-4 20-7Z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M22 2 11 13" />
            </svg>
            {{ submitting ? 'Placing order…' : 'Place Order' }}
          </button>
        </form>
        </div>
        </div>
      </section>
    </div>
  </div>
</template>
