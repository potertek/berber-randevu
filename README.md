# Berber Randevu Sistemi

Tek berber/salon için basit randevu yönetim paneli. Veriler tarayıcıda (localStorage) saklanır — ekstra veritabanı veya kurulum gerektirmez.

## Özellikler

- **Randevu ekleme:** Müşteri adı, hizmet, tarih ve saat
- **Durum yönetimi:** Her randevunun yanında, tıklayınca açılan menüden durumu değiştirebilen renkli buton
  - 🟠 **Bekliyor** (turuncu) — varsayılan
  - 🟢 **Yapıldı** (yeşil) — onaylandı/tamamlandı
  - 🔴 **İptal Edildi** (kırmızı)
- **Tarihe göre görüntüleme:** İstediğin günü seç, "Bugün" ile hızlı dön
- **Analiz sekmesi:** Seçili gün için toplam / yapıldı / bekliyor / iptal sayıları ve dağılım grafiği
- **Ayarlar sayfası** (sağ üstteki ⚙ tuşu):
  - Salon adı, slogan ve başlık alt yazısı — kod kopyalanıp başka berbere verildiğinde buradan değiştirilir, hiçbir yere gömülü değildir
  - Çalışma saatleri (açılış/kapanış) — randevu saat seçenekleri buna göre listelenir
  - Hizmet listesi — randevu eklerken açılır listede çıkar
  - Veri yedekle / geri yükle (JSON dosyası) — cihaz değiştirirken veya yedek için
- **Tasarım:** Sade; turuncu / beyaz / siyah ana renkler

## Yerel Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda http://localhost:3000 açılır.

## Vercel'e Yayınlama

1. Bu klasörü bir GitHub deposuna yükle.
2. [vercel.com](https://vercel.com) → **Add New Project** → depoyu seç.
3. Framework otomatik **Next.js** algılanır, ek ayar gerekmez. **Deploy**'a bas.

Alternatif olarak Vercel CLI ile:

```bash
npm i -g vercel
vercel
```

## Notlar

- Veriler kullanılan tarayıcıda tutulur; tarayıcı verisi temizlenirse randevular silinir. Berberin her zaman aynı cihaz/tarayıcıyı kullanması önerilir.
- Birden fazla cihazdan ortak erişim gerekirse veritabanı (örn. Vercel Postgres) eklenebilir.
