// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // REQUIRED for Tauri: no SSR, hash-based routing
  ssr: false,
  router: {
    options: {
      hashMode: true,
    },
  },

  modules: [
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
    '@pinia/nuxt',
  ],

  components: [
    { path: '~/components', pathPrefix: false },
  ],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap',
        },
      ],
    },
  },

  // ─── i18n ────────────────────────────────────────────────────────────────
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe',  file: 'tr.json' },
    ],
    defaultLocale: 'en',
    strategy: 'no_prefix',
    langDir: 'locales/',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'mac-haze-locale',
      redirectOn: 'root',
      alwaysRedirect: false,
    },
  },

  // ─── Color mode ──────────────────────────────────────────────────────────
  colorMode: {
    preference: 'system',         // default: follow OS
    fallback: 'dark',             // if system detection fails
    classPrefix: '',
    classSuffix: '-mode',         // adds .dark-mode / .light-mode to <html>
    storageKey: 'mac-haze-theme',
  },

  vite: {
    clearScreen: false,
    envPrefix: ['VITE_', 'TAURI_'],
  },

  devServer: {
    port: 3000,
  },
})
