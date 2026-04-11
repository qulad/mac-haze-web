const BASE = 'https://api.steampowered.com'

export interface SteamPlayer {
  steamid:       string
  personaname:   string
  avatarmedium:  string
  avatarfull:    string
  personastate:  number   // 0=offline 1=online 2=busy 3=away 4=snooze
  gameextrainfo?: string  // currently played game name
  gameid?:        string  // currently played game app_id
}

export interface OwnedGame {
  appid:            number
  name:             string
  playtime_forever: number  // minutes
  img_icon_url:     string  // hash — build URL with steamCoverUrl()
}

export interface FriendEntry {
  steamid:       string
  relationship:  string
  friend_since:  number
}

/** Header image URL (460×215). Falls back gracefully if missing. */
export function steamCoverUrl(appId: number): string {
  return `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`
}

export function useSteamApi() {
  const onboarding = useOnboardingStore()

  function apiKey()  { return onboarding.apiKey  }
  function steamId() { return onboarding.steamId }

  async function getOwnedGames(): Promise<OwnedGame[]> {
    const key = apiKey()
    const sid = steamId()
    if (!key || !sid) return []
    const res = await fetch(
      `${BASE}/IPlayerService/GetOwnedGames/v1/?key=${key}&steamid=${sid}&include_appinfo=1&include_played_free_games=1`,
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.response?.games ?? []
  }

  async function getFriendList(): Promise<FriendEntry[]> {
    const key = apiKey()
    const sid = steamId()
    if (!key || !sid) return []
    const res = await fetch(
      `${BASE}/ISteamUser/GetFriendList/v1/?key=${key}&steamid=${sid}&relationship=friend`,
    )
    if (!res.ok) return []
    const data = await res.json()
    return data.friendslist?.friends ?? []
  }

  async function getPlayerSummaries(steamIds: string[]): Promise<SteamPlayer[]> {
    const key = apiKey()
    if (!key || steamIds.length === 0) return []
    // API accepts up to 100 IDs per request
    const chunks: SteamPlayer[] = []
    for (let i = 0; i < steamIds.length; i += 100) {
      const ids = steamIds.slice(i, i + 100).join(',')
      const res = await fetch(
        `${BASE}/ISteamUser/GetPlayerSummaries/v2/?key=${key}&steamids=${ids}`,
      )
      if (!res.ok) continue
      const data = await res.json()
      chunks.push(...(data.response?.players ?? []))
    }
    return chunks
  }

  return { getOwnedGames, getFriendList, getPlayerSummaries }
}
