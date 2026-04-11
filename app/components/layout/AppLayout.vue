<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <div class="app-frame">
    <AppSidebar />
    <main class="content">
      <header class="content-header">
        <h1 class="content-title">{{ title }}</h1>
        <slot name="header-right" />
      </header>
      <div class="content-body">
        <slot />
      </div>
    </main>
  </div>
</template>

<style scoped>
.app-frame { display: flex; height: 100vh; overflow: hidden; }
.content   { flex: 1; overflow: hidden; display: flex; flex-direction: column; background: var(--win); }

.content-header {
  padding: 18px 22px 15px;
  border-bottom: 1px solid var(--border-sub);
  display: flex; align-items: center; justify-content: space-between;
  flex-shrink: 0;
}
.content-title { font-size: 15.5px; font-weight: 600; color: var(--t1); letter-spacing: -.025em; }
.content-body  { flex: 1; padding: 18px 22px; overflow-y: auto; }
</style>
