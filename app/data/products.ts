// Centralized product catalog — SAMPLE / placeholder data only.
// Prices are sample values in Ethiopian Birr (ETB) and images are
// stock placeholders. Replace this file's contents (or point `image`
// at the client's real photography in /public/images/products/) before launch.

export interface Product {
  id: number
  name: string
  description: string
  /** Price in Ethiopian Birr (ETB). */
  price: number
  /** Path under /public, e.g. "/images/products/kraft-bag.jpg". */
  image: string
  /** Descriptive alternative text for the product image. */
  imageAlt: string
  category: string
  /** When false, the product is hidden from the public catalog. */
  available: boolean
  /** When true, the product may appear in the homepage featured section. */
  featured: boolean
  isSample?: boolean
}

export const HERO_IMAGE = '/images/hero.jpg'

export const products: Product[] = [
  {
    id: 1,
    name: 'Kraft Paper Bag',
    description:
      'Classic natural kraft bag with a sturdy flat handle. A versatile, earth-friendly choice for retail and takeaway packaging.',
    price: 45,
    image: '/images/products/kraft-paper-bag.jpg',
    imageAlt: 'Natural kraft paper bag with a flat handle',
    category: 'Kraft Bags',
    available: true,
    featured: true,
    isSample: true
  },
  {
    id: 2,
    name: 'White Paper Bag',
    description:
      'Clean white laminated paper bag with rope handles — a polished look for boutique shops, gifts and events.',
    price: 55,
    image: '/images/products/white-paper-bag.jpg',
    imageAlt: 'White laminated paper bag with rope handles',
    category: 'White Bags',
    available: true,
    featured: true,
    isSample: true
  },
  {
    id: 3,
    name: 'Shopping Paper Bag',
    description:
      'Roomy shopping bag designed for groceries and everyday purchases, with comfortable carry handles.',
    price: 60,
    image: '/images/products/shopping-paper-bag.jpg',
    imageAlt: 'Roomy shopping paper bag with comfortable carry handles',
    category: 'Shopping Bags',
    available: true,
    featured: true,
    isSample: true
  },
  {
    id: 4,
    name: 'Gift Paper Bag',
    description:
      'Elegant gift bag with ribbon handles, perfect for presents, celebrations and premium packaging.',
    price: 75,
    image: '/images/products/gift-paper-bag.jpg',
    imageAlt: 'Elegant gift paper bag with ribbon handles',
    category: 'Gift Bags',
    available: true,
    featured: true,
    isSample: true
  },
  {
    id: 5,
    name: 'Rope-Handle Kraft Bag',
    description:
      'Extra-sturdy kraft bag with twisted rope handles, ideal for heavier goods and farmer-market style retail.',
    price: 50,
    image: '/images/products/rope-handle-bag.jpg',
    imageAlt: 'Sturdy kraft paper bag with twisted rope handles',
    category: 'Kraft Bags',
    available: true,
    featured: false,
    isSample: true
  },
  {
    id: 6,
    name: 'Clip-Handle White Bag',
    description:
      'Minimal white bag finished with wooden clip handles — a modern accent for boutique and craft packaging.',
    price: 65,
    image: '/images/products/clip-handle-white.jpg',
    imageAlt: 'Minimal white paper bag with wooden clip handles',
    category: 'White Bags',
    available: true,
    featured: false,
    isSample: true
  },
  {
    id: 7,
    name: 'Market Tote Bag',
    description:
      'Large-capacity tote in natural paper, made for weekly markets, groceries and bulk purchases.',
    price: 80,
    image: '/images/products/market-tote.jpg',
    imageAlt: 'Large-capacity natural paper market tote bag',
    category: 'Shopping Bags',
    available: true,
    featured: false,
    isSample: true
  },
  {
    id: 8,
    name: 'Petite Gift Bag',
    description:
      'Small gift bag sized for jewelry, cosmetics and party favors.',
    price: 35,
    image: '/images/products/petite-gift-bag.jpg',
    imageAlt: 'Small gift paper bag for jewelry, cosmetics and party favors',
    category: 'Gift Bags',
    available: false,
    featured: false,
    isSample: true
  }
]

/** Products visible in the public catalog (available only). */
export const availableProducts = products.filter((p) => p.available)

/** Products eligible for the homepage featured section. */
export const featuredProducts = availableProducts.filter((p) => p.featured)

/** Categories derived dynamically from the catalog. */
export const productCategories = [...new Set(availableProducts.map((p) => p.category))]
