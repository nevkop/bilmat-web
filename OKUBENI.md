# BİLMAT tanıtım sitesi (bilmat-web)

Saf statik site: `index.html` + derlenmiş Tailwind CSS + küçük bir JavaScript. Sunucu, veritabanı, çerez ya da dış yazı tipi yok.

## Klasör yapısı

```
bilmat-web/
├─ index.html                 Sayfanın tamamı
├─ .nojekyll                  GitHub Pages dosyaları olduğu gibi yayınlasın
├─ assets/
│  ├─ css/site.css            Tailwind'den üretilmiş CSS (elle düzenlemeyin)
│  ├─ js/main.js              Menü, sekmeler, büyütme, video, kopyala; son sürümü GitHub'dan okur
│  ├─ img/                    Logo, simge, paylaşım görseli (paylasim.jpg)
│  │  └─ ekranlar/            Program ekran görüntüleri (sahte isimli demo veriden)
│  ├─ img/kapak/              Video kapak görselleri
│  └─ video/                  Tanıtım videoları (yalnız oynatınca yüklenir; her biri 100 MB GitHub sınırının altında)
└─ arac/                      Yalnız geliştirme içindir (yayına gerekmez)
   ├─ tailwind-girdi.css      Özel bileşen stilleri (sekme, SSS, ekran kartı…)
   └─ css-uret.cjs            site.css'i yeniden üretir
```

## Bilgisayarda önizleme

`bilmat-web` klasöründe PowerShell açıp:

```powershell
python -m http.server 8765
```

Tarayıcıda `http://localhost:8765` adresini açın. (index.html'e çift tıklamak da çalışır; video ve kopyala düğmesi yerel sunucuda daha sağlıklı denenir.)

## Yeni sürüm çıkınca

Bir şey yapmanız gerekmez. Sayfa her açılışta `nevkop/bilmat-surumler` deposundaki **Latest** sürümü GitHub'dan okur; sürüm numarası, dosya boyutu ve indirme bağlantısı kendiliğinden güncellenir. GitHub'a ulaşılamazsa `assets/js/main.js` başındaki yedek değerler (`SURUM`, `BOYUT`) gösterilir; arada bir bunları da güncellemek iyi olur.

## Tasarımı değiştirdikten sonra CSS'i yeniden üretme

`index.html`'e yeni bir Tailwind sınıfı eklediyseniz `site.css`'i yenileyin (internet gerekir, bir kez Tailwind derleyicisini indirir):

```powershell
..\ders-dagitim\node_modules\electron\dist\electron.exe arac\css-uret.cjs
```

## GitHub Pages'e yayınlama

1. GitHub'da **herkese açık** yeni bir depo açın (ör. `bilmat-web`). Ücretsiz hesapta Pages yalnız herkese açık depoda çalışır.
2. Bu klasörün **içindekileri** depoya gönderin (`arac/` gönderilse de zararı yok):
   ```powershell
   git init
   git add .
   git commit -m "BİLMAT tanıtım sitesi"
   git branch -M main
   git remote add origin https://github.com/nevkop/bilmat-web.git
   git push -u origin main
   ```
3. Depoda **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, klasör `/ (root)` → Save.
4. Bir iki dakika sonra site `https://nevkop.github.io/bilmat-web/` adresinde açılır.

## Vercel'e yayınlama

1. vercel.com'a GitHub hesabınızla girin → **Add New → Project** → `bilmat-web` deposunu seçin.
2. Framework Preset: **Other**, Build Command boş, Output Directory boş (kök) → **Deploy**.
3. Site `https://bilmat-web.vercel.app` gibi bir adreste açılır; her `git push` sonrası kendiliğinden güncellenir.

## WhatsApp önizlemesi

`index.html` başındaki `og:image`, `og:url` ve `canonical` satırları `https://nevkop.github.io/bilmat-web/` adresine göre yazıldı. Site başka bir adrese (ör. Vercel ya da kendi alan adınız) taşınırsa bu üç satırı yeni adresle güncelleyin.

## Notlar

- Ekran görüntüleri sahte isimli demo veritabanının kopyasından alındı; gerçek öğretmen/okul adı yoktur.
- Kurulum dosyası bağlantısı: `github.com/nevkop/bilmat-surumler` sürüm sayfası.
