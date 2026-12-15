const SITE_URL = 'https://brana.pro.et'
const SITE_NAME = 'Brana Printing and Packaging'
const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero.jpg`
const DEFAULT_OG_IMAGE_ALT =
  'Brana Printing and Packaging paper bags and packaging products in Addis Ababa, Ethiopia'

interface PageSeoOptions {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  noIndex?: boolean
}

export const usePageSeo = ({
  title,
  description,
  path,
  image,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  imageWidth = 1600,
  imageHeight = 1067,
  noIndex = false
}: PageSeoOptions) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const canonicalUrl = new URL(normalizedPath, SITE_URL).toString()
  const imageUrl = image ? new URL(image, SITE_URL).toString() : DEFAULT_OG_IMAGE

  useSeoMeta({
    title,
    description,
    robots: noIndex ? 'noindex, follow' : 'index, follow',
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: canonicalUrl,
    ogSiteName: SITE_NAME,
    ogLocale: 'en_US',
    ogImage: {
      url: imageUrl,
      secureUrl: imageUrl,
      type: 'image/jpeg',
      width: imageWidth,
      height: imageHeight,
      alt: imageAlt
    },
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl,
    twitterImageAlt: imageAlt
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
        key: 'canonical'
      }
    ]
  })
}
