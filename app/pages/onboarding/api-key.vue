<script setup lang="ts">
definePageMeta({ layout: false })

const { t }      = useI18n()
const router     = useRouter()
const onboarding = useOnboardingStore()

const apiKey = ref('')

async function submit() {
  if (apiKey.value.length < 32) return
  try {
    await onboarding.validateApiKey(apiKey.value.trim())
    router.push('/library')
  }
  catch { /* error shown below */ }
}
</script>

<template>
  <div class="page">
    <div class="bg-blur" />

    <div class="modal">
      <StepIndicator :current="3" />

      <div class="modal-header">
        <h2 class="modal-title">{{ t('onboarding.apiKey.title') }}</h2>
        <p class="modal-sub">{{ t('onboarding.apiKey.description') }}</p>
      </div>

      <form @submit.prevent="submit">
        <AppInput
          v-model="apiKey"
          mono
          :placeholder="t('onboarding.apiKey.label')"
          autocomplete="off"
          autofocus
        />

        <a
          href="https://steamcommunity.com/dev/apikey"
          target="_blank"
          class="api-link"
        >
          steamcommunity.com/dev/apikey ↗
        </a>

        <p v-if="onboarding.error" class="error">{{ t('onboarding.apiKey.error.invalid') }}</p>

        <AppButton type="submit" full :loading="onboarding.loading" style="margin-top:14px">
          {{ t('onboarding.apiKey.submit') }}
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
  width: 360px; background: var(--win);
  border: 1px solid var(--border); border-radius: var(--r);
  padding: 28px 30px 30px;
  box-shadow: var(--shadow-win);
}
.modal-header { text-align: center; margin: 20px 0; }
.modal-title  { font-size: 15.5px; font-weight: 600; color: var(--t1); letter-spacing: -.025em; margin-bottom: 5px; }
.modal-sub    { font-size: 12.5px; color: var(--t2); line-height: 1.55; }
.api-link {
  display: block; text-align: center;
  font-size: 11.5px; color: var(--accent);
  margin-top: 9px; text-decoration: none;
  opacity: .8;
  transition: opacity .15s;
}
.api-link:hover { opacity: 1; }
.error { font-size: 12.5px; color: var(--err); text-align: center; margin-top: 10px; }
</style>
