<script setup lang="ts">
import { ref } from 'vue'
import type { Product } from '~/data/products'

const props = withDefaults(
  defineProps<{
    product: Product
    headingLevel?: 'h2' | 'h3'
  }>(),
  { headingLevel: 'h3' }
)

const imageFailed = ref(false)
const justAdded = ref(false)
let addedTimer: ReturnType<typeof setTimeout> | undefined

const { addToCart } = useCart()

const handleAddToCart = () => {
  if (!props.product.available) return
  addToCart(props.product.id)
  justAdded.value = true
  clearTimeout(addedTimer)
  addedTimer = setTimeout(() => {
    justAdded.value = false
  }, 1500)
}

const formatPrice = (price: number) => `ETB ${price.toLocaleString('en-US')}`
</script>

<template>
  <article class="group flex flex-col overflow-hidden rounded-2xl border border-brand-brown/10 bg-white shadow-card transition-shadow hover:shadow-soft">
    <div class="relative aspect-[4/3] overflow-hidden bg-cream-light">
      <img
        v-if="!imageFailed"
        :src="product.image"
        :alt="product.imageAlt"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        @error="imageFailed = true"
      >
      <div
        v-else
        class="flex h-full w-full flex-col items-center justify-center gap-2 text-brand-brown/50"
        role="img"
        :aria-label="`${product.name} — image unavailable`"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="h-12 w-12">
          <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9Z" />
        </svg>
        <span class="text-xs">Image coming soon</span>
      </div>
      <span
        v-if="product.isSample"
        class="absolute left-3 top-3 rounded-full bg-brand-brown/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-cream"
      >
        Sample
      </span>
    </div>

    <div class="flex flex-1 flex-col p-5">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-medium uppercase tracking-wider text-brand-olive">
          {{ product.category }}
        </span>
        <span class="font-serif text-lg font-semibold text-brand-dark">
          {{ formatPrice(product.price) }}
        </span>
      </div>

      <component :is="headingLevel" class="mt-1.5 font-serif text-lg font-semibold text-brand-brown">
        {{ product.name }}
      </component>
      <p class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-brand-brown/70">
        {{ product.description }}
      </p>

      <button
        type="button"
        class="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-colors"
        :class="
          justAdded
            ? 'bg-brand-olive text-white'
            : 'bg-brand-brown text-cream hover:bg-brand-dark'
        "
        :aria-live="justAdded ? 'polite' : undefined"
        @click="handleAddToCart"
      >
        <svg
          v-if="justAdded"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          class="h-4 w-4"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
        </svg>
        {{ justAdded ? 'Added to Cart' : 'Add to Cart' }}
      </button>
    </div>
  </article>
</template>
