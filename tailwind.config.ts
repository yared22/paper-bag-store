import type { Config } from 'tailwindcss'

// Brand palette — centralized here so it can be adjusted in one place.
// Brown = primary brand, Cream = site background, Olive = muted accent.
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          brown: '#593B28',
          dark: '#3D291D',
          olive: '#78815B'
        },
        cream: {
          DEFAULT: '#F5EEDC',
          beige: '#E9DCC4',
          light: '#F0E5D0'
        }
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgb(61 41 29 / 0.15)',
        card: '0 4px 20px -6px rgb(61 41 29 / 0.12)'
      }
    }
  }
} satisfies Config
