<script setup lang="ts">
defineProps<{
  modelValue:  string
  type?:       string
  placeholder?: string
  mono?:       boolean
  error?:      boolean
}>()
defineEmits<{ 'update:modelValue': [v: string] }>()
</script>

<template>
  <input
    :value="modelValue"
    :type="type ?? 'text'"
    :placeholder="placeholder"
    :class="['inp', { 'inp-mono': mono, 'inp-error': error }]"
    @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>

<style scoped>
.inp {
  width: 100%;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--rs);
  padding: 9px 12px;
  font-family: var(--font-sans);
  font-size: 14px;
  color: var(--t1);
  outline: none;
  transition: border-color .15s, box-shadow .15s;
}
.inp::placeholder { color: var(--t3); }
.inp:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-dim);
}
.inp-mono { font-family: var(--font-mono); font-size: 12.5px; }
.inp-error { border-color: var(--err); }
.inp-error:focus { box-shadow: 0 0 0 3px var(--err-dim); }
</style>
