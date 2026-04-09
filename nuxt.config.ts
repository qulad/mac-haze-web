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
