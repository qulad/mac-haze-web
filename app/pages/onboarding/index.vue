<script setup lang="ts">
definePageMeta({ layout: false })

const { t }      = useI18n()
const router     = useRouter()
const onboarding = useOnboardingStore()

const username = ref('')
const password = ref('')

const loginErrorMsg = computed(() => {
  const e = onboarding.error
  if (!e) return ''
  if (e.includes('INVALID_PASSWORD')) return t('onboarding.login.errorInvalidPassword')
  if (e.includes('RATE_LIMITED'))      return t('onboarding.login.errorRateLimit')
  return t('onboarding.login.error')
})

async function submit() {
  if (!username.value || !password.value) return
  try {
    await onboarding.login(username.value, password.value)
    router.push('/library')
  }
  catch (e: unknown) {
    if (String(e).includes('STEAM_GUARD_REQUIRED')) {
      router.push('/onboarding/steam-guard')
    }
    // error displayed via onboarding.error
  }
}
</script>

<template>
  <div class="page">
    <div class="card">
      <div class="logo">
        <div class="logo-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round">
            <path d="M3 12h18M3 16h18M6 8h12M9 4h6"/>
          </svg>
        </div>
        <div class="logo-name">Mac Haze</div>
        <div class="logo-sub">{{ t('onboarding.tagline') }}</div>
      </div>

      <form @submit.prevent="submit">
        <div class="field">
          <label class="label">{{ t('onboarding.login.username') }}</label>
          <AppInput v-model="username" :placeholder="t('onboarding.login.username')" autocomplete="username" />
        </div>
        <div class="field">
          <label class="label">{{ t('onboarding.login.password') }}</label>
          <AppInput v-model="password" type="password" :placeholder="t('onboarding.login.password')" autocomplete="current-password" />
        </div>

        <p v-if="onboarding.error" class="error">{{ loginErrorMsg }}</p>

        <AppButton type="submit" full :loading="onboarding.loading" style="margin-top:10px">
          {{ t('onboarding.login.submit') }}
        </AppButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page {
  height: 100vh; display: flex; align-items: center; justify-content: center;
  background: var(--bg);
}
.card {
  width: 380px; background: var(--win);
  border: 1px solid var(--border); border-radius: var(--r);
  padding: 36px 36px 28px;
  box-shadow: var(--shadow-win);
}
.logo         { text-align: center; margin-bottom: 28px; }
.logo-icon    { width: 46px; height: 46px; background: var(--accent-dim); border: 1px solid var(--accent-ring); border-radius: 13px; display: flex; align-items: center; justify-content: center; margin: 0 auto 11px; }
.logo-name    { font-family: var(--font-mono); font-size: 21px; font-weight: 400; color: var(--t1); letter-spacing: -.04em; }
.logo-sub     { font-size: 12.5px; color: var(--t3); margin-top: 4px; }
.field        { display: flex; flex-direction: column; gap: 5px; margin-bottom: 13px; }
.label        { font-size: 11.5px; font-weight: 500; color: var(--t2); letter-spacing: .02em; }
.error        { font-size: 12.5px; color: var(--err); margin-bottom: 8px; }
</style>
