<script setup lang="ts">
import { usePageSeo } from '~/composables/usePageSeo';
import { useJsonLd } from '~/composables/useJsonLd'
import { HERO_IMAGE, featuredProducts } from '~/data/products'
import {
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
  organizationSchema,
  websiteSchema
} from '~/data/site'

const title = 'Brana Printing and Packaging | Paper Bags & Food Packaging in Ethiopia'
const description =
  'Brana Printing and Packaging is a supplier of paper bags, custom-branded packaging and food packaging in Addis Ababa, Ethiopia. Explore shopping and gift bags, pizza boxes and more.'

usePageSeo({
  title,
  description,
  path: '/'
})

useJsonLd({
  '@context': 'https://schema.org',
  '@graph': [
    organizationSchema,
    websiteSchema,
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en'
    }
  ]
})
useHead({
  meta: [
    {
      name: 'google-site-verification',
      content: 'TFpSnTPARaLmTu7hntqLGQIhSrsnHKhPKC0gK5KwA4Y'
    }
  ]
})
const highlights = [
  {
    title: 'Quality Materials',
    description:
      'Strong, food-safe papers and boards chosen for durability and a premium feel.',
    icon: 'M12 21c-4-3.5-8-6.6-8-11a8 8 0 0 1 16 0c0 4.4-4 7.5-8 11Z'
  },
  {
    title: 'Custom Branding',
    description:
      'Add your logo, colors and messages — every bag can be made uniquely yours.',
    icon: 'M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7L12 3Z'
  },
  {
    title: 'Eco-Friendly',
    description:
      'Biodegradable, recyclable paper packaging that customers feel good about.',
    icon: 'M11 20A7 7 0 0 1 4 13c0-4 3-8 8-11 5 3 8 7 8 11a7 7 0 0 1-7 7Z M5 13h14'
  }
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:px-8">
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-olive">
          Eco-friendly packaging
        </p>
        <h1 class="mt-4 font-serif text-4xl font-semibold leading-tight text-brand-dark sm:text-5xl lg:text-6xl">
          Beautiful paper bags for every business
        </h1>
        <p class="mt-6 max-w-xl text-lg leading-relaxed text-brand-brown/75">
          From everyday shopping bags to elegant gift packaging — durable,
          customizable and kind to the planet. Browse our catalog and let us
          help you find the perfect bag.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <NuxtLink
            to="/products"
            class="rounded-full bg-brand-brown px-7 py-3 text-sm font-semibold text-cream shadow-soft transition-colors hover:bg-brand-dark"
          >
            Explore Products
          </NuxtLink>
          <a
            href="#why-us"
            class="rounded-full border border-brand-brown/30 px-7 py-3 text-sm font-semibold text-brand-brown transition-colors hover:border-brand-brown"
          >
            Why Choose Us
          </a>
        </div>
      </div>

      <div class="relative">
        <img
          :src="HERO_IMAGE"
          alt="Natural kraft paper bags with rope handles"
          class="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
        >
        <div class="absolute -bottom-5 -left-5 hidden rounded-2xl bg-white/90 px-5 py-4 shadow-card backdrop-blur sm:block">
          <p class="font-serif text-2xl font-semibold text-brand-dark">100%</p>
          <p class="text-xs text-brand-brown/70">Natural &amp; biodegradable</p>
        </div>
      </div>
    </section>

    <!-- Featured products -->
    <section id="products" class="border-t border-brand-brown/10 bg-cream-light/50">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="font-serif text-3xl font-semibold text-brand-dark sm:text-4xl">
            Featured Products
          </h2>
          <p class="mt-4 text-brand-brown/70">
            A handpicked selection of our most popular paper bags. Sample items
            shown — final products and pricing may vary.
          </p>
        </div>

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
        </div>

        <div class="mt-12 text-center">
          <NuxtLink
            to="/products"
            class="inline-flex items-center gap-2 text-sm font-semibold text-brand-brown underline decoration-brand-olive decoration-2 underline-offset-8 transition-colors hover:text-brand-dark"
          >
            View full catalog
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="h-4 w-4">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why choose us -->
    <section id="why-us" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="font-serif text-3xl font-semibold text-brand-dark sm:text-4xl">
          Why Choose Us
        </h2>
        <p class="mt-4 text-brand-brown/70">
          We combine traditional craftsmanship with modern packaging needs.
        </p>
      </div>

      <div class="mt-12 grid gap-8 sm:grid-cols-3">
        <div
          v-for="item in highlights"
          :key="item.title"
          class="rounded-2xl border border-brand-brown/10 bg-white p-8 text-center shadow-card"
        >
          <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream-beige text-brand-brown">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" class="h-7 w-7">
              <path stroke-linecap="round" stroke-linejoin="round" :d="item.icon" />
            </svg>
          </span>
          <h3 class="mt-5 font-serif text-xl font-semibold text-brand-dark">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-brand-brown/70">{{ item.description }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div class="rounded-3xl bg-brand-dark px-6 py-14 text-center sm:px-12">
        <h2 class="font-serif text-3xl font-semibold text-cream sm:text-4xl">
          Ready to find your perfect bag?
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-cream/75">
          Browse the full catalog, or reach out and we'll help you choose sizes,
          styles and customization options.
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
          <NuxtLink
            to="/products"
            class="rounded-full bg-cream px-7 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-cream-light"
          >
            Browse Catalog
          </NuxtLink>
          <a
            href="#contact"
            class="rounded-full border border-cream/40 px-7 py-3 text-sm font-semibold text-cream transition-colors hover:border-cream"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
