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
  ],

  // ─── i18n ────────────────────────────────────────────────────────────────
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe',  file: 'tr.json' },
    ],
    defaultLocale: 'en',
    strategy: 'no_prefix',
    lazy: true,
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
    // Prevent Vite from clearing Tauri's console output
    clearScreen: false,
    envPrefix: ['VITE_', 'TAURI_'],
    server: {
      strictPort: true,
      port: 3000,
    },
  },
})
