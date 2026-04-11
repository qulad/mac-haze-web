import type { SteamPlayer } from '~/composables/useSteamApi'

export const useFriendsStore = defineStore('friends', () => {
  const { getFriendList, getPlayerSummaries } = useSteamApi()

  const players  = ref<SteamPlayer[]>([])
  const loading  = ref(false)
  const error    = ref<string | null>(null)

  const playing = computed(() => players.value.filter(p => p.gameid))
  const online  = computed(() => players.value.filter(p => !p.gameid && p.personastate > 0))
  const offline = computed(() => players.value.filter(p => !p.gameid && p.personastate === 0))

  async function load() {
    loading.value = true
    error.value   = null
    try {
      const friends = await getFriendList()
      const ids     = friends.map(f => f.steamid)
      players.value = await getPlayerSummaries(ids)
    }
    catch (e) {
      error.value = String(e)
    }
    finally {
      loading.value = false
    }
  }

  return { players, loading, error, playing, online, offline, load }
})
