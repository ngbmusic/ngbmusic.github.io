# NGB Music — Resmi Dinleme Sitesi

Nusret Gümüşboğa / NGB Music Production için özgün kodla hazırlanmış,
bağımsız bir statik web sitesi.

## Amaç

Bu site, Nusret Gümüşboğa YouTube kanalının resmi giriş kapısıdır:

- Kanaldaki tüm videolar (163 video) sayfada gömülü oynatılır; izlenmeler
  YouTube'a işlenir.
- "Abone Ol" düğmeleri YouTube'un resmi
  `?sub_confirmation=1` bağlantısına gider; ziyaretçi tek tıkla abonelik
  onay ekranını görür.
- Sahte abone/izlenme kullanılmaz; büyüme gerçek ziyaretçilerledir.

**Canlı adres:** https://givenchyi58.github.io/

Site GitHub Pages ile herkese açık yayınlanmaktadır.

## Lisans durumu (neden güvenlidir?)

- Bu sitenin kodu **bu klasörde sıfırdan yazılmıştır** ve **MIT lisanslıdır**
  (bkz. `LICENSE`). Ticari kullanım serbesttir, kredi şartı yoktur.
- Kod yazılırken `Yin-Hongwei/music-website` deposunun kodu **kopyalanmadı**.
  O depo **CC BY-NC 4.0** lisanslıdır (ticari kullanım yasak + kredi şartı);
  buradaki benzerlik yalnızca genel fikir düzeyindedir (müzik listesi,
  oynatıcı, yönetim yerine tek sayfa). Bu yüzden lisans riski yoktur.
- Sitede dinletilen kayıtlar sanatçının kendi çalışmalarıdır.

## Nasıl açılır?

İki yol:

1. `index.html` dosyasına çift tıklayın (tarayıcıda açılır).
2. Yerel sunucuyla: bu klasörde `python -m http.server 8765` çalıştırıp
   tarayıcıda `http://127.0.0.1:8765` adresine gidin.

Kurulum, derleme veya veritabanı gerekmez.

## Şarkı ekleme

1. MP3 dosyanızı `audio/` klasörüne kopyalayın.
2. `tracks.js` dosyasına bir kayıt ekleyin:

```js
{ title: "Sarki Adi", artist: "Nusret Gümüşboğa", src: "audio/dosya.mp3", note: "Söz & Müzik / Aranje: Nusret Gümüşboğa" }
```

Sayfayı yenilediğinizde şarkı listede görünür.

## Kapsam kararı

Bu site **yalnızca sanatçının kendi kayıtlarını** yayınlar. Herkese açık
yükleme (kullanıcıların şarkı paylaşımı) yoktur; bu, telif ve moderasyon
riskini sıfırda tutar. İleride bir topluluk bölümü istenirse, ayrı ve
moderasyonlu bir yapı olarak ayrıca değerlendirilir.

## AI Şarkı Atölyesi bölümü

Sayfadaki form; konu, tarz, vokal ve ruh haline göre ACE-Step Studio /
YuE2 Studio uygulamalarında kullanılacak bir şarkı tarifi metni üretir.
Üretimin kendisi bu uygulamalarda yapılır (bu siteye gömülü değildir).
Metni kopyalayıp ilgili uygulamaya yapıştırmanız yeterlidir.

- ACE-Step Studio: `C:\Users\PC\AppData\Local\ACE-Step Studio\ACE-Step-Studio.exe`
- YuE2 Studio: `C:\Users\PC\AppData\Local\YuE2 Studio\YuE2-Studio.exe`

## Dosyalar

| Dosya | Açıklama |
| --- | --- |
| `index.html` | Sayfa yapısı |
| `styles.css` | Görünüm |
| `tracks.js` | Çalma listesi (düzenlenebilir) |
| `player.js` | Oynatıcı mantığı |
| `workshop.js` | AI tarif hazırlayıcı |
| `audio/` | Şarkı dosyaları |
| `LICENSE` | MIT lisans metni |
