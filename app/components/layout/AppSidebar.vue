<script setup lang="ts">
const { t }         = useI18n()
const downloads     = useDownloadsStore()
const route         = useRoute()

const items = computed(() => [
  { to: '/library',   label: t('nav.library'),   icon: 'grid' },
  { to: '/downloads', label: t('nav.downloads'),  icon: 'download', badge: downloads.activeCount || null },
  { to: '/friends',   label: t('nav.friends'),    icon: 'users' },
])
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-icon">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round">
          <path d="M3 12h18M3 16h18M6 8h12M9 4h6"/>
        </svg>
      </div>
      <span class="brand-name">mac-haze</span>
    </div>

    <nav class="nav">
      <NuxtLink
        v-for="item in items"
        :key="item.to"
        :to="item.to"
        :class="['nav-item', { active: route.path === item.to }]"
      >
        <!-- icons -->
        <svg v-if="item.icon === 'grid'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
          <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
        </svg>
        <svg v-else-if="item.icon === 'download'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <svg v-else-if="item.icon === 'users'" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>

        <span class="label">{{ item.label }}</span>
        <span v-if="item.badge" class="badge">{{ item.badge }}</span>
      </NuxtLink>
    </nav>

    <NuxtLink to="/settings" :class="['nav-item', 'settings', { active: route.path === '/settings' }]">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      <span class="label">{{ t('nav.settings') }}</span>
    </NuxtLink>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 208px;
  flex-shrink: 0;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border-sub);
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.brand {
  display: flex; align-items: center; gap: 9px;
  padding: 6px 10px 14px; margin-bottom: 2px;
}
.brand-icon {
  width: 26px; height: 26px;
  background: var(--accent-dim);
  border: 1px solid var(--accent-ring);
  border-radius: 7px;
  display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.brand-name { font-family: var(--font-mono); font-size: 13px; font-weight: 500; color: var(--t1); letter-spacing: -.03em; }

.nav { display: flex; flex-direction: column; gap: 2px; flex: 1; }

.nav-item {
  display: flex; align-items: center; gap: 9px;
  padding: 7.5px 10px;
  border-radius: var(--rs);
  color: var(--t2); font-size: 13.5px; font-weight: 400;
  transition: background .12s, color .12s;
  text-decoration: none;
}
.nav-item:hover { background: var(--surface); color: var(--t1); }
.nav-item.active { background: var(--surface-active); color: var(--t1); }
.nav-item svg { flex-shrink: 0; opacity: .65; }
.nav-item.active svg { opacity: 1; color: var(--accent2); }

.label { flex: 1; }
.badge {
  background: var(--accent); color: #fff;
  font-size: 10.5px; font-weight: 600;
  border-radius: 10px; padding: 1px 5.5px; min-width: 17px; text-align: center;
}

.settings { margin-top: auto; }
</style>
