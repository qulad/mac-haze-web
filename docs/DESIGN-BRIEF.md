# mac-haze — Tasarım Brifing

## Ne bu uygulama?

macOS masaüstü uygulaması. Kullanıcı Steam'e ait 32-bit Windows oyunlarını
bu uygulama üzerinden indirip oynuyor. Steam'in kendi arayüzü Wine'da çalışmıyor,
bu yüzden biz ayrı bir arayüz yapıyoruz.

Teknoloji: Tauri (Rust) + Web frontend. Aslında bir browser, ama tam ekran
native pencerede çalışıyor. macOS native widget yok — tamamen özel tasarım.

---

## Ekranlar

### 1. Onboarding (ilk açılış — zorunlu, atlanamaz)

Uygulama ilk açıldığında kullanıcının 3 adımı tamamlaması gerekiyor.
Tamamlanmadan ana ekrana geçilemiyor.

#### 1a. Giriş Formu

**Amaç:** Steam kullanıcı adı + şifre almak.

**Alanlar:**
- Username (text input)
- Password (password input, göster/gizle toggle'ı olabilir)
- "Giriş Yap" butonu

**Yükleme durumu:** Buton tıklandıktan sonra backend'e istek gidiyor, cevap
1–10 saniye arası gelebilir. Buton devre dışı + loading göstergesi.

**Hata durumu:** Yanlış şifre, ağ hatası vb. — aynı ekranda hata mesajı.

---

#### 1b. Steam Guard Modal

**Ne zaman çıkar:** Kullanıcının hesabında Steam Guard (2FA) açıksa,
giriş formundan sonra otomatik olarak bu modal açılır.

**Amaç:** Email veya Steam Authenticator'dan gelen 6 haneli kodu almak.

**Tasarım notu:** Modal veya tam ekran overlay olabilir. Kullanıcı bu kodu
email'inden veya telefon uygulamasından bakarak girecek.

**Alanlar:**
- "Steam Guard kodu" text input (6 hane, otomatik büyük harf veya nümerik)
- "Onayla" butonu
- Loading + hata durumu

---

#### 1c. API Key Ekranı

**Ne zaman çıkar:** Başarılı Steam girişinden sonra.

**Amaç:** Steam Web API key'i almak. Bu key; oyun kapak fotoğrafları,
arkadaş listesi ve oynanma süresi için gerekli.

**Kullanıcı nereden alacak:**
`steamcommunity.com/dev/apikey` adresinden ücretsiz alınıyor.
Kullanıcıya bu URL'yi göstermek gerekiyor (tıklanabilir link veya kopyalanabilir).

**Alanlar:**
- API Key text input
- "Doğrula" butonu

**Arka planda ne oluyor (tasarımda gösterilmesi gereken adımlar):**
1. API key geçerli mi? (Steam'e sorulur)
2. Bu key, giriş yapılan hesaba mı ait? (cross-validation)
3. Keychain'e kaydediliyor

Bu 3 adım otomatik sırayla çalışıyor. Kullanıcıya "doğrulanıyor..." gibi
bir ilerleme göstergesi yeterli.

**Hata durumları:**
- Geçersiz key → hata mesajı, aynı ekranda
- Farklı hesaba ait key → "Bu key başka bir Steam hesabına ait" mesajı

---

#### 1d. Onboarding Tamamlandı

Kısa bir geçiş ekranı veya animasyon (zorunlu değil, opsiyonel).
Ardından ana ekrana yönlendirme.

---

### 2. Kütüphane (ana ekran)

**Amaç:** Kullanıcının sahip olduğu oyunları göstermek.

**Veri kaynağı:**
- Oyun ID listesi: SteamCMD'den geliyor (gerçek sahiplik)
- Oyun adı + kapak fotoğrafı: Steam CDN'den çekiliyor
  - Kapak: `https://cdn.akamai.steamstatic.com/steam/apps/{app_id}/header.jpg`
  - Boyut: 460×215 px

**Görünüm:** Grid (ızgara) düzeni öneriliyor. Her kart:
- Kapak fotoğrafı
- Oyun adı
- "İndir" veya "Oyna" butonu (oyun indirilmişse "Oyna", değilse "İndir")

**Boş durum:** Oyun listesi henüz yüklenmediyse veya hiç oyun yoksa.

**Yükleme durumu:** Oyun ID'leri geldi ama isimler/kapaklar henüz yükleniyor.

---

### 3. İndirmeler

**Amaç:** Aktif ve tamamlanmış indirmeleri göstermek.

**Veri (backend'den event olarak geliyor):**
```
download_progress → { percent: 45, downloaded_bytes: 12345678, total_bytes: 27340800 }
download_complete → {}
download_failed   → { reason: "disk full" }
```

**Her indirme kartında:**
- Oyun adı + kapak (küçük)
- İlerleme çubuğu (% ve MB/GB göstergesi)
- Durum: indiriliyor / tamamlandı / hata
- Hata varsa: hata mesajı

**Boş durum:** "Henüz indirme yok"

---

### 4. Arkadaşlar

**Amaç:** Steam arkadaş listesini göstermek.

**Veri (Steam Web API'den, frontend doğrudan çeker):**
- Arkadaşın adı (Steam display name)
- Avatar
- Durum: online / offline / oyun oynuyor
- Oyun oynuyorsa: hangi oyun

**Sıralama önerisi:** Online olanlar üstte, oyun oynayanlar en üstte.

**Boş durum:** Arkadaş listesi boşsa veya API key izin vermiyorsa.

---

### 5. Ayarlar

**Amaç:** Uygulama yapılandırması.

**Alanlar:**
- API Key — mevcut key göster + değiştirme imkanı
- Wine Prefix Yolu — oyunların nereye kurulduğu (`~/wine-steam`)
- Hakkında — versiyon, GitHub linki

---

## Navigasyon

4 ana sekme: **Kütüphane · İndirmeler · Arkadaşlar · Ayarlar**

Onboarding sırasında navigasyon gizli — sadece onboarding ekranı görünür.

---

## Teknik Kısıtlar

- **Pencere boyutu:** Minimum 800×600, genelde 1100×700 civarı kullanılır
- **Platform:** Sadece macOS (hem Apple Silicon hem Intel)
- **Mod:** Light/dark mode — macOS sistem ayarını takip edebilir ama zorunlu değil
- **Font:** Sistem fontu (SF Pro) veya özel font — serbest
- **İkon:** `.icns` formatında gerekiyor (Tauri build için), tasarıma dahil edilebilir

---

## Marka Yönü

Steam arayüzünü kopyalamak trademark riski taşıyor — kendi kimliği olacak.
Başlangıç noktası olarak referans alınabilecek uygulamalar:
Doppler, Vinyls, Lungo — minimalist macOS uygulamaları.

---

## Teslim Formatı

Figma frame'leri yeterli. Geliştirme için:
- Tüm ekranlar + durumlar (loading, error, empty)
- Renk + tipografi sistemi (CSS değişkenleri olarak kolayca çevrilebilmeli)
- Mobil/tablet gerekmez — sadece masaüstü

---

## Özet: Kaç Ekran?

| Ekran | Durum sayısı |
|---|---|
| Onboarding: Giriş | normal, loading, hata |
| Onboarding: Steam Guard modal | normal, loading, hata |
| Onboarding: API Key | normal, loading, hata (2 tip) |
| Kütüphane | normal, loading, boş |
| İndirmeler | normal (aktif), tamamlandı, hata, boş |
| Arkadaşlar | normal, loading, boş |
| Ayarlar | normal |

**Toplam: 7 ekran, ~18 durum.**
