<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'success' | 'danger'
  size?:    'sm' | 'md'
  loading?: boolean
  full?:    boolean
  type?:    'button' | 'submit' | 'reset'
}>()
</script>

<template>
  <button
    :type="type ?? 'button'"
    :class="[
      'btn',
      `btn-${variant ?? 'primary'}`,
      `btn-${size ?? 'md'}`,
      { 'btn-full': full, 'btn-loading': loading },
    ]"
    :disabled="loading"
  >
    <span v-if="loading" class="spinner" />
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: var(--rs);
  font-family: var(--font-sans);
  font-weight: 500;
  letter-spacing: -.01em;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity .12s, filter .12s;
}
.btn:disabled { opacity: .55; }

/* sizes */
.btn-md { padding: 9px 16px; font-size: 13.5px; }
.btn-sm { padding: 5.5px 11px; font-size: 12.5px; border-radius: var(--rx); }
.btn-full { width: 100%; }

/* variants */
.btn-primary   { background: var(--accent); color: #fff; }
.btn-secondary { background: var(--surface); border: 1px solid var(--border); color: var(--t1); }
.btn-success   { background: var(--ok-dim); border: 1px solid var(--ok-border); color: var(--ok); }
.btn-danger    { background: var(--err-dim); border: 1px solid var(--err-border); color: var(--err); }

/* spinner */
.spinner {
  width: 13px; height: 13px;
  border: 1.5px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin .6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
