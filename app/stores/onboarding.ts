export type OnboardingStateName =
  | 'initial'
  | 'steamCmdLoginPending'
  | 'steamGuardPending'
  | 'steamCmdLoginComplete'
  | 'apiKeyPending'
  | 'crossValidationPending'
  | 'complete'
  | 'failed'

export interface OnboardingState {
  state:     OnboardingStateName
  steam_id?: number
  username?: string
  api_key?:  string
  step?:     string
  reason?:   string
}

export const useOnboardingStore = defineStore('onboarding', () => {
  const { invoke, listen } = useTauri()

  const current  = ref<OnboardingState>({ state: 'initial' })
  const loading  = ref(false)
  const error    = ref<string | null>(null)

  const isComplete = computed(() => current.value.state === 'complete')
  const apiKey     = computed(() => current.value.api_key ?? null)
  const steamId    = computed(() => current.value.steam_id?.toString() ?? null)
  const username   = computed(() => current.value.username ?? null)

  /** Load status on app start — reads from Keychain via Rust. */
  async function init() {
    try {
      const s = await invoke<OnboardingState>('onboarding_status')
      current.value = s
    }
    catch { /* not yet onboarded */ }
  }

  async function login(username: string, password: string) {
    loading.value = true
    error.value   = null
    try {
      const s = await invoke<OnboardingState>('onboarding_login', { username, password })
      current.value = s
      return s
    }
    catch (e: unknown) {
      const msg = String(e)
      if (msg === 'STEAM_GUARD_REQUIRED') {
        current.value = { state: 'steamGuardPending', username }
        throw new Error('STEAM_GUARD_REQUIRED')
      }
      error.value = msg
      throw e
    }
    finally {
      loading.value = false
    }
  }

  async function submitSteamGuard(code: string) {
    loading.value = true
    error.value   = null
    try {
      const s = await invoke<OnboardingState>('onboarding_submit_guard', { code })
      current.value = s
      return s
    }
    catch (e: unknown) {
      error.value = String(e)
      throw e
    }
    finally {
      loading.value = false
    }
  }

  async function validateApiKey(apiKey: string) {
    loading.value = true
    error.value   = null
    try {
      const s = await invoke<OnboardingState>('onboarding_validate_api_key', { api_key: apiKey })
      current.value = s
      return s
    }
    catch (e: unknown) {
      error.value = String(e)
      throw e
    }
    finally {
      loading.value = false
    }
  }

  /** Listen for async state transitions from Rust. */
  function startListening() {
    listen<OnboardingState>('onboarding_state',    e => { current.value = e.payload })
    listen<OnboardingState>('onboarding_complete', e => { current.value = e.payload })
  }

  return {
    current, loading, error,
    isComplete, apiKey, steamId, username,
    init, login, submitSteamGuard, validateApiKey, startListening,
  }
})
