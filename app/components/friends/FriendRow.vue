<script setup lang="ts">
import type { SteamPlayer } from '~/composables/useSteamApi'

defineProps<{ player: SteamPlayer }>()

const { t } = useI18n()

function statusVariant(p: SteamPlayer): 'online' | 'ingame' | 'away' | 'offline' {
  if (p.gameid)           return 'ingame'
  if (p.personastate > 2) return 'away'
  if (p.personastate > 0) return 'online'
  return 'offline'
}

function statusLabel(p: SteamPlayer): string {
  const v = statusVariant(p)
  if (v === 'ingame') return t('friends.status.inGame')
  if (v === 'away')   return t('friends.status.away')
  if (v === 'online') return t('friends.status.online')
  return t('friends.status.offline')
}

function initials(name: string): string {
  return name.slice(0, 1).toUpperCase()
}
</script>

<template>
  <div class="row">
    <div class="avatar">
      <img
        v-if="player.avatarmedium"
        :src="player.avatarmedium"
        :alt="player.personaname"
        class="avatar-img"
      />
      <span v-else class="avatar-initials">{{ initials(player.personaname) }}</span>
    </div>

    <div class="info">
      <div class="name">{{ player.personaname }}</div>
      <div v-if="player.gameextrainfo" class="game">{{ player.gameextrainfo }}</div>
    </div>

    <StatusBadge :variant="statusVariant(player)">
      {{ statusLabel(player) }}
    </StatusBadge>
  </div>
</template>

<style scoped>
.row {
  display: flex; align-items: center; gap: 11px;
  padding: 9px 12px; border-radius: var(--rs);
  transition: background .12s;
}
.row:hover { background: var(--surface); }

.avatar {
  width: 34px; height: 34px; border-radius: 9px; flex-shrink: 0;
  background: var(--surface-hover); overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.avatar-img { width: 100%; height: 100%; object-fit: cover; }
.avatar-initials { font-size: 13px; font-weight: 600; color: var(--t2); }

.info  { flex: 1; min-width: 0; }
.name  { font-size: 13.5px; font-weight: 500; color: var(--t1); letter-spacing: -.01em; }
.game  { font-size: 11.5px; color: var(--t3); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
