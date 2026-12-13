<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

const route = useRoute()
const mobileOpen = ref(false)
const { totalQuantity } = useCart()

// Cart count lives in localStorage (client-only) — render 0 during SSR
// and hydration, then show the real count once mounted.
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const displayedQuantity = computed(() => (mounted.value ? totalQuantity.value : 0))

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/#why-us' },
  { label: 'Contact', to: '/#contact' }
]

watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-brand-brown/10 bg-cream/90 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" class="flex items-center gap-2">
        <span
          class="flex h-9 w-9 items-center justify-center rounded-full bg-brand-brown text-cream"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-5 w-5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9Z" />
          </svg>
        </span>
        <span class="font-serif text-xl font-semibold text-brand-dark">The Paper Bag Co.</span>
      </NuxtLink>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Primary">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="text-sm font-medium text-brand-brown/80 transition-colors hover:text-brand-brown"
          active-class="text-brand-brown underline decoration-brand-olive decoration-2 underline-offset-8"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <NuxtLink
          to="/cart"
          class="relative flex h-10 w-10 items-center justify-center rounded-full text-brand-brown transition-colors hover:bg-cream-beige"
          :aria-label="`Shopping cart (${displayedQuantity} items)`"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-6 w-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 7h12l1.2 13.2a1 1 0 0 1-1 1.1H5.8a1 1 0 0 1-1-1.1L6 7Z" />
            <path stroke-linecap="round" d="M9 10V6a3 3 0 0 1 6 0v4" />
          </svg>
          <span
            class="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-olive px-1 text-[11px] font-semibold text-white"
            aria-hidden="true"
          >{{ displayedQuantity }}</span>
        </NuxtLink>

        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full text-brand-brown transition-colors hover:bg-cream-beige md:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-6 w-6">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <nav
      v-if="mobileOpen"
      id="mobile-nav"
      class="border-t border-brand-brown/10 bg-cream px-4 py-3 md:hidden"
      aria-label="Mobile"
    >
      <NuxtLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="block rounded-lg px-3 py-2.5 text-base font-medium text-brand-brown/80 hover:bg-cream-beige"
        active-class="bg-cream-beige text-brand-brown"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
  </header>
</template>
