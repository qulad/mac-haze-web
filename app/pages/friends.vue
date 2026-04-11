<script setup lang="ts">
const { t }   = useI18n()
const friends = useFriendsStore()

onMounted(() => friends.load())
</script>

<template>
  <AppLayout>
    <template #header>
      <h1 class="page-title">{{ t('nav.friends') }}</h1>
      <span v-if="friends.online.length + friends.playing.length > 0" class="online-count">
        {{ friends.online.length + friends.playing.length }} {{ t('friends.status.online') }}
      </span>
    </template>

    <div v-if="friends.loading" class="state-msg">
      <span class="spinner" />
    </div>

    <div v-else-if="friends.error" class="state-msg err">
      {{ friends.error }}
    </div>

    <div v-else-if="friends.players.length === 0" class="state-msg muted">
      {{ t('friends.empty') }}
    </div>

    <div v-else class="content">
      <template v-if="friends.playing.length > 0">
        <div class="section-label">{{ t('friends.sections.playing') }}</div>
        <FriendRow v-for="f in friends.playing" :key="f.steamid" :friend="f" />
      </template>

      <template v-if="friends.online.length > 0">
        <div class="section-label">{{ t('friends.sections.online') }}</div>
        <FriendRow v-for="f in friends.online" :key="f.steamid" :friend="f" />
      </template>

      <template v-if="friends.offline.length > 0">
        <div class="section-label">{{ t('friends.sections.offline') }}</div>
        <FriendRow v-for="f in friends.offline" :key="f.steamid" :friend="f" />
      </template>
    </div>
  </AppLayout>
</template>

<style scoped>
.page-title  { font-size: 15px; font-weight: 600; color: var(--t1); letter-spacing: -.02em; }
.online-count {
  margin-left: 10px;
  font-size: 11px; padding: 2px 8px;
  background: color-mix(in srgb, #3fb950 15%, transparent);
  color: #3fb950;
  border-radius: 100px;
  border: 1px solid color-mix(in srgb, #3fb950 30%, transparent);
}
.content { padding: 10px 0; }
.section-label {
  font-size: 10.5px; font-weight: 600;
  color: var(--t3); letter-spacing: .06em; text-transform: uppercase;
  padding: 12px 20px 4px;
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
