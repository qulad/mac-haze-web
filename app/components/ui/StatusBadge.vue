<script setup lang="ts">
defineProps<{
  variant: 'online' | 'ingame' | 'away' | 'offline'
}>()
</script>

<template>
  <span :class="['badge', `badge-${variant}`]">
    <span class="dot" />
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 500;
  white-space: nowrap;
}
.dot { width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; flex-shrink: 0; }
.badge-online  { background: var(--ok-dim);   color: var(--ok);   }
.badge-ingame  { background: var(--blue-dim);  color: var(--blue); }
.badge-away    { background: rgba(255,214,10,.1); color: var(--warn); }
.badge-offline { background: rgba(255,255,255,.04); color: var(--t3); }
</style>
