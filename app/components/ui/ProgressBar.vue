<script setup lang="ts">
defineProps<{
  percent: number
  variant?: 'default' | 'success' | 'error'
}>()
</script>

<template>
  <div class="track">
    <div
      :class="['fill', `fill-${variant ?? 'default'}`]"
      :style="{ width: `${Math.min(100, percent)}%` }"
    />
  </div>
</template>

<style scoped>
.track {
  height: 3.5px;
  background: var(--surface-hover);
  border-radius: 2px;
  overflow: hidden;
  flex: 1;
}
.fill { height: 100%; border-radius: 2px; transition: width .3s; }
.fill-default { background: var(--accent); }
.fill-success { background: var(--ok); }
.fill-error   { background: var(--err); }
</style>
