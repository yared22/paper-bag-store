export const SITE_URL = 'https://brana.pro.et'
export const SITE_NAME = 'Brana'
export const ORGANIZATION_NAME = 'Brana Printing and Packaging'
export const WEBSITE_ALTERNATE_NAME = ORGANIZATION_NAME
export const SITE_LOGO_URL = `${SITE_URL}/brana-logo-circle.svg`

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const organizationSchema = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: ORGANIZATION_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: SITE_LOGO_URL,
    width: 700,
    height: 700
  },
  description:
    'Brana Printing and Packaging supplies paper bags, custom-branded packaging and food packaging in Addis Ababa, Ethiopia.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Addis Ababa',
    addressCountry: 'ET'
  },
  telephone: '+251931197127',
  email: 'branaprintingandpackaging@gmail.com'
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  alternateName: WEBSITE_ALTERNATE_NAME,
  url: `${SITE_URL}/`,
  publisher: {
    '@id': ORGANIZATION_ID
  }
}
