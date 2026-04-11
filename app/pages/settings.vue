<script setup lang="ts">
import type { AppLocale } from '~/composables/useSettings'

const { t }      = useI18n()
const onboarding = useOnboardingStore()
const { locale, setLocale, colorModePreference, setColorMode } = useSettings()

const maskedKey = computed(() => {
  const k = onboarding.apiKey
  if (!k || k.length < 8) return '—'
  return k.slice(0, 4) + '••••••••••••••••••••••••••••' + k.slice(-4)
})

function copyKey() {
  if (onboarding.apiKey) navigator.clipboard.writeText(onboarding.apiKey)
}
</script>

<template>
  <AppLayout>
    <template #header>
      <h1 class="page-title">{{ t('nav.settings') }}</h1>
    </template>

    <div class="sections">

      <!-- Steam Account -->
      <section class="section">
        <h2 class="section-title">{{ t('settings.account.section') }}</h2>
        <div class="rows">
          <div class="row">
            <span class="row-label">{{ t('settings.account.username') }}</span>
            <span class="row-value mono">{{ onboarding.username ?? '—' }}</span>
          </div>
          <div class="row">
            <span class="row-label">{{ t('settings.account.steamId') }}</span>
            <span class="row-value mono">{{ onboarding.steamId ?? '—' }}</span>
          </div>
          <div class="row">
            <span class="row-label">{{ t('settings.account.apiKey') }}</span>
            <span class="row-value mono key-val" @click="copyKey" :title="t('common.copy')">
              {{ maskedKey }}
            </span>
          </div>
        </div>
      </section>

      <!-- Appearance -->
      <section class="section">
        <h2 class="section-title">{{ t('settings.appearance.section') }}</h2>
        <div class="rows">
          <div class="row">
            <span class="row-label">{{ t('settings.appearance.theme') }}</span>
            <div class="seg">
              <button
                v-for="opt in ['light','dark','system']"
                :key="opt"
                class="seg-btn"
                :class="{ active: colorModePreference === opt }"
                @click="setColorMode(opt as 'light'|'dark'|'system')"
              >
                {{ t(`settings.appearance.themes.${opt}`) }}
              </button>
            </div>
          </div>
          <div class="row">
            <span class="row-label">{{ t('settings.appearance.language') }}</span>
            <div class="seg">
              <button
                v-for="loc in ['en','tr']"
                :key="loc"
                class="seg-btn"
                :class="{ active: locale === loc }"
                @click="setLocale(loc as AppLocale)"
              >
                {{ loc.toUpperCase() }}
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Wine -->
      <section class="section">
        <h2 class="section-title">{{ t('settings.wine.section') }}</h2>
        <div class="rows">
          <div class="row">
            <span class="row-label">{{ t('settings.wine.prefix') }}</span>
            <span class="row-value mono muted">~/.wine</span>
          </div>
        </div>
      </section>

      <!-- About -->
      <section class="section">
        <h2 class="section-title">{{ t('settings.about.section') }}</h2>
        <div class="rows">
          <div class="row">
            <span class="row-label">{{ t('settings.about.version') }}</span>
            <span class="row-value mono">0.1.0</span>
          </div>
          <div class="row">
            <span class="row-label">GitHub</span>
            <a href="https://github.com/ahmet/mac-haze" target="_blank" class="row-link">
              github.com/ahmet/mac-haze ↗
            </a>
          </div>
        </div>
      </section>

    </div>
  </AppLayout>
</template>

<style scoped>
.page-title { font-size: 15px; font-weight: 600; color: var(--t1); letter-spacing: -.02em; }

.sections { padding: 20px; display: flex; flex-direction: column; gap: 20px; max-width: 520px; }

.section { background: var(--surface); border: 1px solid var(--border); border-radius: var(--r); overflow: hidden; }
.section-title {
  font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase;
  color: var(--t3); padding: 12px 16px 8px;
  border-bottom: 1px solid var(--border);
}

.rows { display: flex; flex-direction: column; }
.row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border);
}
.row:last-child { border-bottom: none; }

.row-label { font-size: 12.5px; color: var(--t2); }
.row-value { font-size: 12.5px; color: var(--t1); }
.row-value.mono { font-family: var(--font-mono); font-size: 11.5px; }
.row-value.muted { color: var(--t3); }
.key-val { cursor: pointer; }
.key-val:hover { color: var(--accent); }

.row-link {
  font-size: 12px; color: var(--accent); text-decoration: none;
  font-family: var(--font-mono);
  opacity: .85;
  transition: opacity .15s;
}
.row-link:hover { opacity: 1; }

.seg { display: flex; gap: 1px; background: var(--border); border-radius: 6px; overflow: hidden; }
.seg-btn {
  font-size: 11.5px; padding: 4px 10px;
  background: var(--surface); color: var(--t2);
  border: none; cursor: pointer;
  transition: background .15s, color .15s;
}
.seg-btn.active { background: var(--accent); color: #fff; }
.seg-btn:hover:not(.active) { background: var(--win); color: var(--t1); }
</style>
