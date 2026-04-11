<script setup lang="ts">
const { t }   = useI18n()
const library = useLibraryStore()
const downloads = useDownloadsStore()

const search = ref('')

const filtered = computed(() =>
  library.games.filter(g =>
    g.name.toLowerCase().includes(search.value.toLowerCase())
  )
)

onMounted(() => library.load())
</script>

<template>
  <AppLayout>
    <template #header>
      <h1 class="page-title">{{ t('nav.library') }}</h1>
      <input
        v-model="search"
        class="search"
        :placeholder="t('library.search')"
        type="search"
      />
    </template>

    <div v-if="library.loading" class="state-msg">
      <span class="spinner" />
    </div>

    <div v-else-if="library.error" class="state-msg err">
      {{ library.error }}
    </div>

    <div v-else-if="filtered.length === 0" class="state-msg muted">
      {{ search ? t('library.noResults') : t('library.empty') }}
    </div>

    <div v-else class="grid">
      <GameCard
        v-for="game in filtered"
        :key="game.appId"
        :game="game"
        :downloading="downloads.entries.get(game.appId)?.status === 'downloading'"
        @download="downloads.start(game.appId, game.name, game.coverUrl, `~/Games/${game.appId}`)"
      />
    </div>
  </AppLayout>
</template>

<style scoped>
.page-title { font-size: 15px; font-weight: 600; color: var(--t1); letter-spacing: -.02em; }
.search {
  margin-left: auto;
  width: 200px; height: 28px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: var(--rs); color: var(--t1);
  font-size: 12.5px; padding: 0 10px;
  outline: none;
  transition: border-color .15s;
}
.search:focus { border-color: var(--accent); }
.search::placeholder { color: var(--t3); }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 14px;
  padding: 20px;
}

.state-msg {
  display: flex; align-items: center; justify-content: center;
  height: 200px; font-size: 13px; color: var(--t2);
}
.state-msg.err   { color: var(--err); }
.state-msg.muted { color: var(--t3); }

.spinner {
  width: 20px; height: 20px;
  border: 2px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin .7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg) } }
</style>
