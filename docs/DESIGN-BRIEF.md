# mac-haze — Tasarım Brifing

## Uygulama Nedir?

macOS masaüstü uygulaması (Tauri — native pencerede çalışan web arayüzü).
Kullanıcı Windows-only Steam oyunlarını indirip Wine üzerinde oynuyor.
Steam'in kendi arayüzü macOS'ta çalışmıyor; biz onun yerini alıyoruz.

**Platform:** Sadece macOS (Apple Silicon + Intel)
**Pencere:** Minimum 800×600, tipik kullanım ~1100×700
**Mod:** macOS sistem temasını takip etmesi tercih edilir (light/dark)

---

## Veri Referansı

Ekranlar tasarlanmadan önce elindeki verinin ne olduğunu bilmek gerekiyor.
Her şey bu bölümde tanımlı; ekran sayfaları buraya referans verir.

---

### Veri Tipleri

#### `OnboardingState`
Onboarding'in hangi adımda olduğunu söyler. Her adım geçişinde backend
bir event fırlatır.

```
{ state: "initial" }
{ state: "steamCmdLoginPending" }
{ state: "steamGuardPending",       username: string }
{ state: "steamCmdLoginComplete",   steam_id: number, username: string }
{ state: "apiKeyPending",           steam_id: number, username: string }
{ state: "crossValidationPending",  steam_id: number, username: string, api_key: string }
{ state: "complete",                steam_id: number, username: string, api_key: string }
{ state: "failed",                  step: string,     reason: string }
```

#### `DownloadEvent`
İndirme sırasında backend'den sürekli akıyor.

```
{ type: "progress",  percent: number (0–100),
                     downloaded_bytes: number,
                     total_bytes: number }
{ type: "completed" }
{ type: "failed",    reason: string }
```

#### `SteamPlayer` *(Steam Web API)*
```
{
  steamid:          string,
  personaname:      string,   // görünen ad
  avatar:           string,   // 32×32 jpg URL
  avatarmedium:     string,   // 64×64 jpg URL
  avatarfull:       string,   // 184×184 jpg URL
  personastate:     number,   // 0=offline 1=online 2=busy 3=away 4=snooze
  gameextrainfo:    string?,  // oynanan oyunun adı (varsa)
  gameid:           string?   // oynanan oyunun app_id (varsa)
}
```

#### `OwnedGame` *(Steam Web API)*
```
{
  appid:                    number,
  name:                     string,
  playtime_forever:         number,   // dakika cinsinden toplam oynama süresi
  img_icon_url:             string    // icon hash (URL için aşağıya bak)
}
```

---

### Veri Kaynakları

#### Tauri Komutları (Rust → Frontend)

| Komut | Parametre | Döndürür |
|---|---|---|
| `onboarding_status` | — | `OnboardingState` |
| `onboarding_login` | `{ username, password }` | `OnboardingState` |
| `onboarding_submit_guard` | `{ code }` | `OnboardingState` |
| `onboarding_validate_api_key` | `{ api_key }` | `OnboardingState` |
| `list_owned_apps` | — | `number[]` (app_id listesi) |
| `download_game` | `{ app_id, install_path }` | `void` |
| `launch_game` | `{ exe_path }` | `void` |

#### Tauri Events (Rust → Frontend, dinlenerek alınır)

| Event | Payload | Ne zaman |
|---|---|---|
| `onboarding_state` | `OnboardingState` | Her adım geçişinde |
| `onboarding_steamguard` | `OnboardingState` | 2FA kodu bekleniyor |
| `onboarding_complete` | `OnboardingState` | Onboarding tamamlandı |
| `download_progress` | `DownloadEvent` | İndirme sırasında sürekli |
| `download_complete` | `DownloadEvent` | İndirme bitti |
| `download_failed` | `DownloadEvent` | İndirme hata verdi |

#### Steam Web API (Frontend doğrudan çağırır)

Base URL: `https://api.steampowered.com`
API Key: onboarding sırasında alınıyor, her istekte `?key=` parametresi.

| Endpoint | Kullanım |
|---|---|
| `ISteamUser/GetPlayerSummaries/v2/?steamids=...` | Profil bilgisi (ad, avatar, durum) |
| `ISteamUser/GetFriendList/v1/?steamid=...` | Arkadaş listesi |
| `IPlayerService/GetOwnedGames/v1/?include_appinfo=1` | Kütüphane (ad + oynama süresi) |

#### Steam CDN (Resim URL'leri)

```
Kapak fotoğrafı (460×215):
https://cdn.akamai.steamstatic.com/steam/apps/{app_id}/header.jpg

Kapsül (231×87, grid için daha kompakt):
https://cdn.akamai.steamstatic.com/steam/apps/{app_id}/capsule_sm_120.jpg

Büyük kapsül (616×353, hero için):
https://cdn.akamai.steamstatic.com/steam/apps/{app_id}/capsule_616x353.jpg

Avatar (icon_hash gerekiyor):
https://avatars.steamstatic.com/{icon_hash}_full.jpg
```

---

## Navigasyon

Onboarding tamamlanana kadar navigasyon tamamen gizli.
Tamamlandıktan sonra 4 sekme:

```
[ Kütüphane ]  [ İndirmeler ]  [ Arkadaşlar ]  [ Ayarlar ]
```

İndirmeler sekmesinde aktif indirme varsa rozet (sayı) gösterilebilir.

---

## Ekran Sayfaları

---

### Sayfa 1 — Onboarding: Giriş

**Ne için:** Steam kullanıcı adı + şifre almak.
Uygulama ilk açıldığında `onboarding_status` → `{ state: "initial" }` dönerse bu ekran gösterilir.

#### Elindeki Veri

Henüz yok — kullanıcıdan alınacak.

#### Aksiyonlar

| Aksiyon | Çağrılan Komut | Beklenen Sonuç |
|---|---|---|
| Formu gönder | `onboarding_login({ username, password })` | `OnboardingState` döner |

#### Ekran Durumları

| Durum | Açıklama |
|---|---|
| `idle` | Form boş, buton aktif |
| `loading` | İstek gönderildi, cevap bekleniyor (1–10 sn) |
| `steam_guard` | 2FA gerekiyor → Steam Guard ekranına geç |
| `error` | Yanlış şifre, ağ hatası vb. — `reason` string'i var |

#### Notlar

- Şifre alanında göster/gizle toggle'ı kullanışlı olabilir
- Loading sırasında form tamamen devre dışı kalmalı
- Hata mesajı: backend'den gelen `reason` string'ini direkt göster

---

### Sayfa 2 — Onboarding: Steam Guard

**Ne için:** Hesapta 2FA açıksa giriş sonrası bu adım geliyor.
Email veya Steam Authenticator'dan gelen 5 haneli kodu kullanıcı giriyor.

#### Elindeki Veri

```
username: string    // önceki adımdan, "Merhaba {username}" gibi gösterilebilir
```

#### Aksiyonlar

| Aksiyon | Çağrılan Komut | Beklenen Sonuç |
|---|---|---|
| Kodu gönder | `onboarding_submit_guard({ code })` | `OnboardingState` döner |

#### Ekran Durumları

| Durum | Açıklama |
|---|---|
| `idle` | Input boş, buton aktif |
| `loading` | Kod Steam'e iletiliyor |
| `error` | Yanlış/süresi geçmiş kod |

#### Notlar

- Steam Guard kodu: 5 karakterli alfanümerik (büyük harf)
- Modal veya tam sayfa olabilir — tasarım kararı
- "Kodu tekrar gönder" seçeneği şu an backend tarafından desteklenmiyor, koyma

---

### Sayfa 3 — Onboarding: API Key

**Ne için:** Steam Web API key'i almak.
Bu olmadan kapak fotoğrafları, arkadaş listesi ve oynama süreleri yüklenemiyor.

#### Elindeki Veri

```
steam_id: number    // önceki adımdan — "Steam ID: {steam_id}" gösterilebilir
username: string
```

#### Aksiyonlar

| Aksiyon | Çağrılan Komut | Beklenen Sonuç |
|---|---|---|
| Key'i gönder | `onboarding_validate_api_key({ api_key })` | `OnboardingState` döner |

**Bu komut arka arkaya 3 şey yapıyor (tek tetiklemede):**
1. Key geçerli mi? → Steam'e soruyor
2. Bu key bu hesaba mı ait? → çapraz doğrulama
3. Keychain'e kaydediyor

Her adım arasında event geliyor: `onboarding_state`, `onboarding_cross_ok`, `onboarding_complete`

#### Ekran Durumları

| Durum | Açıklama |
|---|---|
| `idle` | Input boş, buton aktif |
| `validating` | 3 adım sırayla çalışıyor — tek loading göstergesi yeterli |
| `error_invalid_key` | Key formatı yanlış veya Steam reddetti |
| `error_account_mismatch` | Key geçerli ama başka hesaba ait |
| `success` | Ana ekrana yönlendir |

#### Notlar

- API key nereden alınır: `steamcommunity.com/dev/apikey` — sayfada tıklanabilir link olmalı
- "Account mismatch" hatası özel açıklama gerektiriyor:
  *"Bu key farklı bir Steam hesabına ait. Lütfen giriş yaptığın hesabın key'ini kullan."*
- Validation sırasında adım adım ilerleme gösterilebilir (opsiyonel):
  `"Key doğrulanıyor... → Hesap eşleştiriliyor... → Kaydediliyor..."`

---

### Sayfa 4 — Kütüphane

**Ne için:** Kullanıcının sahip olduğu oyunları grid olarak göstermek.

#### Elindeki Veri

**Adım 1 — App ID listesi** (`list_owned_apps` komutu):
```
number[]    // örn. [570, 440, 550, 730, ...]
```

**Adım 2 — Oyun detayları** (Steam Web API, `GetOwnedGames`):
```typescript
{
  appid:             number,
  name:              string,
  playtime_forever:  number,   // dakika — "148 saat" olarak formatlanabilir
  img_icon_url:      string    // icon hash
}
```

**Kapak fotoğrafı URL'leri** (CDN, hiçbir istek gerekmez):
```
Büyük kapak:  https://cdn.akamai.steamstatic.com/steam/apps/{appid}/header.jpg
              Boyut: 460×215 px

Küçük kapsül: https://cdn.akamai.steamstatic.com/steam/apps/{appid}/capsule_sm_120.jpg
              Boyut: 120×45 px
```

#### Aksiyonlar

| Aksiyon | Çağrılan Komut | Parametre |
|---|---|---|
| İndir | `download_game` | `{ app_id, install_path }` |
| Oyna | `launch_game` | `{ exe_path }` |

#### Ekran Durumları

| Durum | Ne gösterilir |
|---|---|
| `loading` | App ID listesi henüz gelmedi |
| `loaded` | Grid görünümü — her kart: kapak + ad + buton |
| `empty` | Hiç oyun bulunamadı |
| Her oyun kartı: `not_downloaded` | "İndir" butonu |
| Her oyun kartı: `downloading` | Progress göstergesi (İndirmeler sayfasına bak) |
| Her oyun kartı: `downloaded` | "Oyna" butonu |

#### Notlar

- Oynama süresi formatı: `< 60 dk` → "1 saatten az", `>= 60` → "148 saat"
- Kapak görselinin yüklenmediği durum için placeholder tasarlanmalı
- İndir butonuna tıklandığında install path seçimi gerekiyor (native macOS file picker)
- "Oyna" butonunun aktif olması için oyunun `.exe` dosyasının nerede olduğunu bilmek gerekiyor — bu detay şimdilik basit tutulabilir (sabit path varsayımı)

---

### Sayfa 5 — İndirmeler

**Ne için:** Aktif ve tamamlanmış indirmeleri takip etmek.

#### Elindeki Veri

Her indirme için backend sürekli event gönderiyor:
```typescript
// İndirme devam ediyor
{
  type: "progress",
  percent: number,           // 0–100
  downloaded_bytes: number,  // örn. 12_345_678
  total_bytes: number        // örn. 27_340_800
}

// Tamamlandı
{ type: "completed" }

// Hata
{ type: "failed", reason: string }
```

Aynı zamanda kütüphaneden gelen app_id üzerinden oyun adı + kapak fotoğrafı mevcut.

#### Aksiyon

Şu an iptal komutu yok — sadece görüntüleme.

#### Ekran Durumları

| Durum | Ne gösterilir |
|---|---|
| `empty` | "Aktif indirme yok" |
| `downloading` | Progress bar + yüzde + `{X} MB / {Y} GB` |
| `completed` | Tamamlandı göstergesi, "Oyna" butonu |
| `failed` | Hata mesajı (`reason` string'i) |

#### Notlar

- Byte formatı: `< 1024` → "KB", `< 1_048_576` → "MB", büyüğü → "GB"
- Birden fazla eş zamanlı indirme şu an desteklenmiyor — tekli liste yeterli
- Tamamlanan indirmeler listede kalabilir (oturum boyunca)

---

### Sayfa 6 — Arkadaşlar

**Ne için:** Steam arkadaş listesini göstermek.

#### Elindeki Veri

**Arkadaş listesi** (`GetFriendList`):
```
steamid: string[]
```

**Her arkadaşın profili** (`GetPlayerSummaries`, toplu istek):
```typescript
{
  steamid:       string,
  personaname:   string,   // görünen ad
  avatarmedium:  string,   // 64×64 avatar URL (direkt kullanılabilir)
  personastate:  number,   // 0=offline 1=online 2=busy 3=away 4=snooze
  gameextrainfo: string?,  // oynanan oyunun adı — varsa göster
  gameid:        string?   // oynanan oyunun app_id — varsa göster
}
```

#### Aksiyon

Yok — sadece görüntüleme.

#### Kişi Başına Gösterilecekler

| Alan | Kaynak |
|---|---|
| Ad | `personaname` |
| Avatar | `avatarmedium` (64×64 URL) |
| Durum rozeti | `personastate` → renk/ikon |
| Oyun adı | `gameextrainfo` (sadece varsa) |

#### Durum Renk/Etiket Önerileri

| `personastate` | Etiket | Renk önerisi |
|---|---|---|
| 0 | Çevrimdışı | Gri |
| 1 | Çevrimiçi | Yeşil |
| 2 | Meşgul | Kırmızı |
| 3 | Uzakta | Sarı |
| 4 | Uyukluyor | Sarı |
| — | Oyun oynuyor | Mavi (gameextrainfo varsa) |

#### Sıralama

Oyun oynayanlar → Çevrimiçi → Diğer → Çevrimdışı

#### Ekran Durumları

| Durum | Ne gösterilir |
|---|---|
| `loading` | Profiller yükleniyor |
| `loaded` | Arkadaş listesi |
| `empty` | "Arkadaş listesi boş" |

---

### Sayfa 7 — Ayarlar

**Ne için:** Uygulama yapılandırması.

#### Elindeki Veri

```
username:     string    // Keychain'den
steam_id:     number    // Keychain'den
api_key:      string    // Keychain'den (maskeli göster: "••••••••1234")
wine_prefix:  string    // varsayılan: ~/wine-steam
```

#### Aksiyonlar

| Aksiyon | Notlar |
|---|---|
| API Key değiştir | Yeni key ile `onboarding_validate_api_key` tekrar çalışır |
| Wine prefix değiştir | Native macOS folder picker |
| Onboarding'i sıfırla | Keychain'i temizler, uygulamayı giriş ekranına götürür |

#### Ekran Durumları

Tek durum: normal görünüm.

#### Notlar

- API Key her zaman maskeli gösterilmeli, "Göster" toggle'ı opsiyonel
- Sürüm numarası + GitHub linki bu sayfaya eklenebilir
- "Onboarding'i sıfırla" aksiyonu tehlikeli — onay dialog'u önünde olmalı

---

## Teslim Formatı

**Figma frame'leri:**
- Her ekran + her durum ayrı frame
- Light ve dark varyantlar (opsiyonel ama tercih edilir)

**Sistem:**
- Renk paleti (CSS değişkenleri olarak çevrilebilir)
- Tipografi skalası
- Component library (buton, input, badge, card — tekrarlananlar)

**Mobil/tablet gerekmez** — sadece masaüstü.

---

## Özet

| Ekran | Durumlar |
|---|---|
| Onboarding: Giriş | idle · loading · error |
| Onboarding: Steam Guard | idle · loading · error |
| Onboarding: API Key | idle · validating · error_invalid · error_mismatch |
| Kütüphane | loading · loaded · empty · kart: indir/indiriliyor/oyna |
| İndirmeler | empty · downloading · completed · failed |
| Arkadaşlar | loading · loaded · empty |
| Ayarlar | normal |

**7 ekran · ~20 durum**
