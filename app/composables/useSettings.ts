/**
 * useSettings — language and theme management.
 *
 * Both are stored in localStorage (via @nuxtjs/i18n and @nuxtjs/color-mode
 * respectively). No Rust/Tauri involvement needed.
 *
 * Usage:
 *   const { locale, setLocale, colorMode, setColorMode } = useSettings()
 */

export type AppLocale    = 'en' | 'tr'
export type ColorModeVal = 'light' | 'dark' | 'system'

export function useSettings() {
  const { locale, setLocale } = useI18n()
  const colorMode = useColorMode()

  function setColorMode(mode: ColorModeVal) {
    colorMode.preference = mode
  }

  return {
    /** Current locale code: 'en' | 'tr' */
    locale,
    setLocale: (code: AppLocale) => setLocale(code),

    /** Resolved color mode: 'light' | 'dark' */
    resolvedColorMode: computed(() => colorMode.value),

    /** Stored preference: 'light' | 'dark' | 'system' */
    colorModePreference: computed(() => colorMode.preference as ColorModeVal),
    setColorMode,
  }
}
