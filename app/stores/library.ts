import { steamCoverUrl, type OwnedGame } from '~/composables/useSteamApi'

export interface GameEntry {
  appId:        number
  name:         string
  coverUrl:     string
  playtimeMin:  number   // minutes
  downloaded:   boolean
}

export const useLibraryStore = defineStore('library', () => {
  const { invoke }          = useTauri()
  const { getOwnedGames }   = useSteamApi()

  const games    = ref<GameEntry[]>([])
  const loading  = ref(false)
  const error    = ref<string | null>(null)

  async function load() {
    loading.value = true
    error.value   = null
    try {
      // 1. Authoritative ID list from SteamCMD licenses
      const appIds = await invoke<number[]>('list_owned_apps')

      // 2. Enrich with names + playtime from Steam Web API
      let apiGames: OwnedGame[] = []
      try { apiGames = await getOwnedGames() } catch { /* private profile — use IDs only */ }

      const byId = new Map(apiGames.map(g => [g.appid, g]))

      games.value = appIds.map(id => {
        const api = byId.get(id)
        return {
          appId:       id,
          name:        api?.name ?? `App ${id}`,
          coverUrl:    steamCoverUrl(id),
          playtimeMin: api?.playtime_forever ?? 0,
          downloaded:  false,   // TODO: check local install path
        }
      })
    }
    catch (e) {
      error.value = String(e)
    }
    finally {
      loading.value = false
    }
  }

  function markDownloaded(appId: number) {
    const g = games.value.find(g => g.appId === appId)
    if (g) g.downloaded = true
  }

  return { games, loading, error, load, markDownloaded }
})
