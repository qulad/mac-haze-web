<script setup lang="ts">
import type { DownloadEntry } from '~/stores/downloads'

defineProps<{ entry: DownloadEntry }>()
defineEmits<{ retry: []; play: [] }>()

const { t } = useI18n()

function fmt(bytes: number): string {
  if (bytes >= 1_073_741_824) return (bytes / 1_073_741_824).toFixed(1) + ' GB'
  if (bytes >= 1_048_576)     return (bytes / 1_048_576).toFixed(0) + ' MB'
  return (bytes / 1_024).toFixed(0) + ' KB'
}
</script>

<template>
  <div :class="['item', entry.status]">
    <div class="thumb">
      <img :src="entry.coverUrl" :alt="entry.appName" @error="($event.target as HTMLImageElement).style.display='none'" />
    </div>

    <div class="meta">
      <div class="name">{{ entry.appName }}</div>

      <div class="progress-row">
        <ProgressBar
          :percent="entry.percent"
          :variant="entry.status === 'completed' ? 'success' : entry.status === 'failed' ? 'error' : 'default'"
        />
        <span v-if="entry.status === 'downloading'" class="pct">{{ entry.percent }}%</span>
        <span v-else-if="entry.status === 'completed'" class="pct ok">✓</span>
        <span v-else class="pct err">✗</span>
      </div>

      <div v-if="entry.status === 'downloading'" class="size">
        {{ fmt(entry.downloadedBytes) }} / {{ fmt(entry.totalBytes) }}
      </div>
      <div v-else-if="entry.status === 'failed'" class="err-msg">
        {{ entry.error ?? t('downloads.error.unknown') }}
      </div>
    </div>

    <AppButton v-if="entry.status === 'completed'" variant="success" size="sm" @click="$emit('play')">
      {{ t('downloads.play') }}
    </AppButton>
    <AppButton v-else-if="entry.status === 'failed'" variant="danger" size="sm" @click="$emit('retry')">
      {{ t('downloads.retry') }}
    </AppButton>
  </div>
</template>

<style scoped>
.item {
  display: flex; align-items: center; gap: 13px;
  padding: 13px; border-radius: var(--rs);
  background: var(--surface); border: 1px solid var(--border-sub);
}
.item.failed { border-color: rgba(255,69,58,.15); }

.thumb {
  width: 58px; height: 27px; border-radius: 4px; flex-shrink: 0;
  background: var(--surface-hover); overflow: hidden;
}
.thumb img { width: 100%; height: 100%; object-fit: cover; }

.meta { flex: 1; min-width: 0; }
.name { font-size: 13px; font-weight: 500; color: var(--t1); margin-bottom: 5px; letter-spacing: -.01em; }
.progress-row { display: flex; align-items: center; gap: 9px; margin-bottom: 4px; }

.pct     { font-size: 11.5px; font-family: var(--font-mono); font-weight: 600; color: var(--accent); white-space: nowrap; }
.pct.ok  { color: var(--ok); }
.pct.err { color: var(--err); }

.size    { font-size: 11px; font-family: var(--font-mono); color: var(--t3); }
.err-msg { font-size: 11px; color: var(--err); }
</style>
