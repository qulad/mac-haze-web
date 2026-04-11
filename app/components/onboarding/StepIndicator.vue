<script setup lang="ts">
const props = defineProps<{
  current: 1 | 2 | 3 | 4
}>()

const { t } = useI18n()

const steps = computed(() => [
  t('onboarding.steps.login'),
  t('onboarding.steps.steamGuard'),
  t('onboarding.steps.apiKey'),
  t('onboarding.steps.done'),
])
</script>

<template>
  <div class="steps">
    <template v-for="(label, i) in steps" :key="i">
      <div
        :class="[
          'step',
          i + 1 < current ? 'done' : '',
          i + 1 === current ? 'active' : '',
        ]"
        :title="label"
      >
        <div class="dot">{{ i + 1 < current ? '✓' : i + 1 }}</div>
      </div>
      <div v-if="i < steps.length - 1" :class="['line', i + 1 < current ? 'done' : '']" />
    </template>
  </div>
</template>

<style scoped>
.steps { display: flex; align-items: center; justify-content: center; }
.step  { display: flex; align-items: center; }
.dot {
  width: 22px; height: 22px; border-radius: 50%;
  border: 1.5px solid var(--border); background: var(--surface);
  display: flex; align-items: center; justify-content: center;
  font-size: 10.5px; font-weight: 500; color: var(--t3); flex-shrink: 0;
  transition: all .2s;
}
.step.done   .dot { border-color: var(--ok);    color: var(--ok); font-size: 11px; }
.step.active .dot { background: var(--accent); border-color: var(--accent); color: #fff; font-weight: 600; }
.line { width: 28px; height: 1.5px; background: var(--border); transition: background .2s; }
.line.done { background: rgba(52,199,89,.3); }
</style>
