<script setup lang="ts">
import type { GameEntry } from '~/stores/library'

const props = defineProps<{ game: GameEntry }>()
const emit  = defineEmits<{ download: []; play: [] }>()

const { t } = useI18n()

function playtime(min: number): string {
  if (min < 60) return t('library.lessThanOne')
  return t('library.hoursPlayed', { n: Math.floor(min / 60) })
}
</script>

<template>
  <div class="card">
    <div class="cover">
      <img
        :src="game.coverUrl"
        :alt="game.name"
        class="cover-img"
        loading="lazy"
        @error="($event.target as HTMLImageElement).style.display = 'none'"
      />
      <div class="cover-fallback">
        <span class="cover-label">{{ game.appId }}</span>
      </div>
    </div>
    <div class="info">
      <div>
        <div class="name">{{ game.name }}</div>
        <div class="playtime">{{ playtime(game.playtimeMin) }}</div>
      </div>
      <AppButton
        :variant="game.downloaded ? 'success' : 'primary'"
        size="sm"
        @click="game.downloaded ? emit('play') : emit('download')"
      >
        {{ game.downloaded ? t('library.play') : t('library.download') }}
      </AppButton>
    </div>
  </div>
</template>

<style scoped>
.card {
  border-radius: var(--rs); overflow: hidden;
  background: var(--surface); border: 1px solid var(--border-sub);
  transition: border-color .15s, box-shadow .15s;
}
.card:hover { border-color: var(--border); box-shadow: 0 4px 18px rgba(0,0,0,.22); }

.cover { position: relative; width: 100%; aspect-ratio: 460/215; background: var(--surface-hover); overflow: hidden; }
.cover-img { width: 100%; height: 100%; object-fit: cover; display: block; position: relative; z-index: 1; }
.cover-fallback {
  position: absolute; inset: 0; display: flex; align-items: flex-end; padding: 9px;
}
.cover-label { font-family: var(--font-mono); font-size: 9.5px; color: var(--t3); letter-spacing: .04em; }

.info {
  padding: 9px 11px;
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.name     { font-size: 12.5px; font-weight: 500; color: var(--t1); letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.playtime { font-size: 11px; color: var(--t3); margin-top: 1px; }
</style>
