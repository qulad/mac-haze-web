export type DownloadStatus = 'downloading' | 'completed' | 'failed'

export interface DownloadEntry {
  appId:          number
  appName:        string
  coverUrl:       string
  status:         DownloadStatus
  percent:        number
  downloadedBytes:number
  totalBytes:     number
  error?:         string
}

interface ProgressPayload {
  percent:          number
  downloaded_bytes: number
  total_bytes:      number
}

interface FailedPayload {
  reason: string
}

export const useDownloadsStore = defineStore('downloads', () => {
  const { invoke, listen } = useTauri()

  /** Keyed by appId for fast updates */
  const entries     = ref<Map<number, DownloadEntry>>(new Map())
  const activeCount = computed(() =>
    [...entries.value.values()].filter(e => e.status === 'downloading').length,
  )

  /** Currently downloading app_id — needed to correlate events (single download limit) */
  let currentAppId: number | null = null

  function start(appId: number, appName: string, coverUrl: string, installPath: string) {
    currentAppId = appId
    entries.value.set(appId, {
      appId, appName, coverUrl,
      status: 'downloading',
      percent: 0,
      downloadedBytes: 0,
      totalBytes: 0,
    })
    // Trigger reactivity
    entries.value = new Map(entries.value)
    return invoke('download_game', { app_id: appId, install_path: installPath })
  }

  /** Call once on app start to wire up Rust events. */
  function startListening() {
    listen<ProgressPayload>('download_progress', ({ payload }) => {
      if (currentAppId === null) return
      const e = entries.value.get(currentAppId)
      if (!e) return
      e.percent         = payload.percent
      e.downloadedBytes = payload.downloaded_bytes
      e.totalBytes      = payload.total_bytes
      entries.value = new Map(entries.value)
    })

    listen('download_complete', () => {
      if (currentAppId === null) return
      const e = entries.value.get(currentAppId)
      if (!e) return
      e.status  = 'completed'
      e.percent = 100
      entries.value = new Map(entries.value)
      useLibraryStore().markDownloaded(currentAppId)
      currentAppId = null
    })

    listen<FailedPayload>('download_failed', ({ payload }) => {
      if (currentAppId === null) return
      const e = entries.value.get(currentAppId)
      if (!e) return
      e.status = 'failed'
      e.error  = payload.reason
      entries.value = new Map(entries.value)
      currentAppId = null
    })
  }

  const list = computed(() => [...entries.value.values()].reverse())

  return { entries, list, activeCount, start, startListening }
})
