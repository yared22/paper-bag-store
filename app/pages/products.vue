<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePageSeo } from '~/composables/usePageSeo';
import { useJsonLd } from '~/composables/useJsonLd'
import { availableProducts, productCategories } from '~/data/products'
import { ORGANIZATION_ID, SITE_URL, WEBSITE_ID } from '~/data/site'

const title = 'Paper Bags & Food Packaging Products in Ethiopia | Brana'
const description =
  "Explore Brana's paper bags, shopping bags, gift bags and food packaging products in Ethiopia, including pizza and burger boxes. Contact us for custom printing and packaging options."

usePageSeo({
  title,
  description,
  path: '/products'
})

useJsonLd({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/products#webpage`,
      url: `${SITE_URL}/products`,
      name: title,
      description,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en'
    }
  ]
})

const searchQuery = ref('')
const activeCategory = ref<string>('All Products')

const categories = ['All Products', ...productCategories]

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return availableProducts.filter((product) => {
    const matchesCategory =
      activeCategory.value === 'All Products' || product.category === activeCategory.value
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })
})
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div class="max-w-2xl">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-olive">
        Our Catalog
      </p>
      <h1 class="mt-3 font-serif text-4xl font-semibold text-brand-dark sm:text-5xl">
        Paper Bag Collection
      </h1>
      <p class="mt-4 text-lg leading-relaxed text-brand-brown/70">
        Browse our range of kraft, white, shopping and gift paper bags. All
        items shown are samples — contact us for current stock, sizes and
        custom printing options.
      </p>
    </div>

    <!-- Filters -->
    <div class="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div
        class="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="rounded-full border px-4 py-2 text-sm font-medium transition-colors"
          :class="
            activeCategory === category
              ? 'border-brand-brown bg-brand-brown text-cream'
              : 'border-brand-brown/20 bg-white text-brand-brown/80 hover:border-brand-brown/50'
          "
          :aria-pressed="activeCategory === category"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <label class="relative block w-full sm:w-72">
        <span class="sr-only">Search products</span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-brown/50"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path stroke-linecap="round" d="m20 20-3.5-3.5" />
        </svg>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search bags…"
          class="w-full rounded-full border border-brand-brown/20 bg-white py-2.5 pl-10 pr-4 text-sm text-brand-dark placeholder:text-brand-brown/40 focus:border-brand-olive focus:outline-none focus:ring-2 focus:ring-brand-olive/30"
        >
      </label>
    </div>

    <!-- Results -->
    <p class="mt-8 text-sm text-brand-brown/60" aria-live="polite">
      {{ filteredProducts.length }} {{ filteredProducts.length === 1 ? 'product' : 'products' }} found
    </p>

    <div v-if="filteredProducts.length" class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" heading-level="h2" />
    </div>

    <div
      v-else
      class="mt-6 rounded-2xl border border-dashed border-brand-brown/20 bg-white/60 px-6 py-16 text-center"
    >
      <p class="font-serif text-xl font-semibold text-brand-dark">No products found</p>
      <p class="mt-2 text-sm text-brand-brown/70">
        Try a different search term or category.
      </p>
      <button
        type="button"
        class="mt-6 rounded-full border border-brand-brown/30 px-5 py-2 text-sm font-semibold text-brand-brown transition-colors hover:border-brand-brown"
        @click="searchQuery = ''; activeCategory = 'All Products'"
      >
        Clear filters
      </button>
    </div>
  </div>
</template>
