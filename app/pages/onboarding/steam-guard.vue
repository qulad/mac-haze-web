<script setup lang="ts">
definePageMeta({ layout: false })

const { t }      = useI18n()
const router     = useRouter()
const onboarding = useOnboardingStore()

const code = ref('')

async function submit() {
  if (code.value.length < 4) return
  try {
    await onboarding.submitSteamGuard(code.value.toUpperCase())
    router.push('/onboarding/api-key')
  }
  catch { /* error shown below */ }
}
</script>

<template>
  <div class="page">
    <!-- blurred login bg -->
    <div class="bg-blur" />

    <div class="modal">
      <div class="modal-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2"/>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
        </svg>
      </div>

      <div class="modal-header">
        <h2 class="modal-title">{{ t('onboarding.steamGuard.title') }}</h2>
        <p class="modal-sub">{{ t('onboarding.steamGuard.subtitle') }}</p>
      </div>

      <form @submit.prevent="submit">
        <input
          v-model="code"
          class="code-input"
          :placeholder="'X X X X X'"
          maxlength="5"
          autocomplete="one-time-code"
          autofocus
          @input="code = (($event.target as HTMLInputElement).value).toUpperCase()"
        />

        <p v-if="onboarding.error" class="error">{{ t('onboarding.steamGuard.error') }}</p>

        <AppButton type="submit" full :loading="onboarding.loading" style="margin-top:14px">
          {{ t('onboarding.steamGuard.submit') }}
        </AppButton>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page {
  height: 100vh; display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,.55); backdrop-filter: blur(6px);
}
.bg-blur {
  position: fixed; inset: 0;
  background: var(--bg);
  filter: blur(8px);
  z-index: -1;
}
.modal {
  width: 320px; background: var(--win);
  border: 1px solid var(--border); border-radius: var(--r);
  padding: 30px;
  box-shadow: var(--shadow-win);
}
.modal-icon   { width: 42px; height: 42px; background: var(--accent-dim); border-radius: 11px; display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; }
.modal-header { text-align: center; margin-bottom: 20px; }
.modal-title  { font-size: 15.5px; font-weight: 600; color: var(--t1); letter-spacing: -.025em; margin-bottom: 5px; }
.modal-sub    { font-size: 12.5px; color: var(--t2); line-height: 1.55; }
.code-input {
  width: 100%; text-align: center;
  font-family: var(--font-mono); font-size: 26px; font-weight: 400; letter-spacing: .28em;
  padding: 13px 20px;
  background: var(--surface); border: 1px solid var(--accent);
  border-radius: var(--rs); color: var(--t1);
  box-shadow: 0 0 0 3px var(--accent-dim); outline: none;
}
.error { font-size: 12.5px; color: var(--err); text-align: center; margin-top: 10px; }
</style>
