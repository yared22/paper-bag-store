// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@netlify/nuxt'
  ],

  // Nitro server routes are deployed as Netlify Functions;
  // edge functions (Deno) are not needed for this project.
  netlify: {
    edgeFunctions: { enabled: false }
  },

  tailwindcss: {
    // Point at the Tailwind entry stylesheet inside the Nuxt 4 app dir.
    cssPath: '~/assets/css/tailwind.css',
    configPath: 'tailwind.config.ts'
  },

  // Private runtime config — server-side only. Values are injected from
  // NUXT_TELEGRAM_BOT_TOKEN / NUXT_TELEGRAM_CHAT_ID environment variables
  // (locally via .env, on Netlify via site environment variables).
  runtimeConfig: {
    telegramBotToken: '',
    telegramChatId: ''
  }
})
