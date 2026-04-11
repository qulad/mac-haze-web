<script setup lang="ts">
const { t }     = useI18n()
const downloads = useDownloadsStore()
const library   = useLibraryStore()

const items = computed(() =>
  [...downloads.entries.values()].sort((a, b) => {
    const order: Record<string, number> = { downloading: 0, completed: 1, failed: 2 }
    return (order[a.status] ?? 3) - (order[b.status] ?? 3)
  })
)

function gameName(appId: number) {
  return library.games.find(g => g.appId === appId)?.name ?? `App ${appId}`
}
</script>

<template>
  <AppLayout>
    <template #header>
      <h1 class="page-title">{{ t('nav.downloads') }}</h1>
      <span v-if="downloads.activeCount > 0" class="active-badge">
        {{ downloads.activeCount }} {{ t('downloads.active') }}
      </span>
    </template>

    <div v-if="items.length === 0" class="state-msg">
      {{ t('downloads.empty') }}
    </div>

    <div v-else class="list">
      <DownloadItem
        v-for="item in items"
        :key="item.appId"
        :item="item"
        :name="gameName(item.appId)"
      />
    </div>
  </AppLayout>
</template>

<style scoped>
.page-title  { font-size: 15px; font-weight: 600; color: var(--t1); letter-spacing: -.02em; }
.active-badge {
  margin-left: 10px;
  font-size: 11px; padding: 2px 8px;
  background: var(--accent-dim); color: var(--accent);
  border-radius: 100px; border: 1px solid var(--accent-ring);
}
.list { padding: 16px 20px; display: flex; flex-direction: column; gap: 4px; }
.state-msg {
  display: flex; align-items: center; justify-content: center;
  height: 200px; font-size: 13px; color: var(--t3);
}
</style>
