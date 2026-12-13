<script setup lang="ts">
const year = new Date().getFullYear()

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'About', to: '/#why-us' },
  { label: 'Contact', to: '/#contact' }
]
</script>

<template>
  <footer id="contact" class="bg-brand-dark text-cream">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
      <div>
        <p class="font-serif text-xl font-semibold">The Paper Bag Co.</p>
        <p class="mt-3 text-sm leading-relaxed text-cream/70">
          Eco-friendly paper bags, thoughtfully made for businesses that care about
          packaging and the planet.
        </p>
      </div>

      <nav aria-label="Footer">
        <p class="text-sm font-semibold uppercase tracking-wider text-cream/60">Explore</p>
        <ul class="mt-4 space-y-2.5">
          <li v-for="link in navLinks" :key="link.to">
            <NuxtLink :to="link.to" class="text-sm text-cream/80 transition-colors hover:text-white">
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <p class="text-sm font-semibold uppercase tracking-wider text-cream/60">Contact</p>
        <ul class="mt-4 space-y-2.5 text-sm text-cream/80">
          <li>+251 9XX XXX XXX</li>
          <li>hello@example.com</li>
          <li>Addis Ababa, Ethiopia</li>
        </ul>
      </div>

      <div>
        <p class="text-sm font-semibold uppercase tracking-wider text-cream/60">Follow us</p>
        <div class="mt-4 flex gap-3">
          <a
            v-for="social in ['Instagram', 'Facebook', 'Telegram']"
            :key="social"
            href="#"
            class="rounded-full border border-cream/25 px-4 py-1.5 text-sm text-cream/80 transition-colors hover:border-cream/60 hover:text-white"
            :aria-label="social"
          >
            {{ social }}
          </a>
        </div>
      </div>
    </div>

    <div class="border-t border-cream/15">
      <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-cream/60 sm:flex-row sm:px-6 lg:px-8">
        <p>&copy; {{ year }} The Paper Bag Co. All rights reserved.</p>
        <p>Sample storefront — placeholder content.</p>
      </div>
    </div>
  </footer>
</template>
