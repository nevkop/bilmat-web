# BİLMAT tanıtım sitesi (bilmat-web)

Saf statik site: `index.html` + derlenmiş Tailwind CSS + küçük bir JavaScript. Sunucu, veritabanı, çerez ya da dış yazı tipi yok.

## Klasör yapısı

```
bilmat-web/
├─ index.html                 Sayfanın tamamı
├─ .nojekyll                  GitHub Pages dosyaları olduğu gibi yayınlasın
├─ assets/
│  ├─ css/site.css            Tailwind'den üretilmiş CSS (elle düzenlemeyin)
│  ├─ js/main.js              Menü, sekmeler, büyütme, video, kopyala; son sürümleri GitHub'dan okur
│  ├─ surumler.json           Sürüm bilgisi ve notlarının yedeği (GitHub'a ulaşılamazsa kullanılır)
│  ├─ kilavuz/                Kullanım kılavuzu PDF'i
│  ├─ img/                    Logo, simge, paylaşım görseli (paylasim.jpg)
│  │  └─ ekranlar/            Program ekran görüntüleri (sahte isimli demo veriden)
│  ├─ img/kapak/              Video kapak görselleri
│  └─ video/                  Tanıtım videoları (yalnız oynatınca yüklenir; her biri 100 MB GitHub sınırının altında)
└─ arac/                      Yalnız geliştirme içindir (yayına gerekmez)
   ├─ tailwind-girdi.css      Özel bileşen stilleri (sekme, SSS, ekran kartı…)
   ├─ css-uret.cjs            site.css'i yeniden üretir
   ├─ surum-yedek.py          assets/surumler.json yedeğini yeniler
   └─ alan-adi.py             Sitenin adresini (alan adını) değiştirir
```

## Bilgisayarda önizleme

`bilmat-web` klasöründe PowerShell açıp:

```powershell
python -m http.server 8765
```

Tarayıcıda `http://localhost:8765` adresini açın. (index.html'e çift tıklamak da çalışır; video ve kopyala düğmesi yerel sunucuda daha sağlıklı denenir.)

## Yeni sürüm çıkınca

Bir şey yapmanız gerekmez. Sayfa her açılışta `nevkop/bilmat-surumler` deposundaki son sürümleri GitHub'dan okur:

- sürüm numarası, dosya boyutu ve indirme bağlantısı kendiliğinden güncellenir;
- **Neler yeni?** bölümünde son 4 sürümün notları gösterilir. Notlar, sürüm sayfasına yazılan metindir (`## Yeni`, `## İyileştirme`, `## Düzeltme` başlıkları ve `- ` ile başlayan maddeler; `**kalın**` desteklenir).

GitHub'a ulaşılamazsa `assets/surumler.json` yedeği kullanılır; o da okunamazsa indirme kutusunda `assets/js/main.js` başındaki `SURUM`/`BOYUT` değerleri görünür ve "Neler yeni?" bölümü gizlenir. Yedeği arada bir yenilemek iyi olur:

```powershell
python arac\surum-yedek.py
```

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

## Kendi alan adına geçiş (ör. www.bilmat.com.tr)

Sayfadaki bütün bağlantılar görelidir; site hangi adreste açılırsa açılsın çalışır. Tam adres yalnız WhatsApp/sosyal medya önizlemesi için gereken üç satırda (`canonical`, `og:url`, `og:image`) bulunur.

1. Alan adını aldığınız firmanın DNS panelinde:
   - `www` için **CNAME** kaydı: `nevkop.github.io`
   - Kök alan (`bilmat.com.tr`) için dört **A** kaydı: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
2. GitHub'da `bilmat-web` deposu → **Settings → Pages → Custom domain** kutusuna `www.bilmat.com.tr` yazıp **Save**. GitHub depoya bir `CNAME` dosyası ekler; sonra yerelde `git pull` yapın.
3. DNS oturunca (birkaç dakika–birkaç saat) aynı sayfada **Enforce HTTPS** kutusunu işaretleyin.
4. Önizleme adreslerini yeni adrese çevirip gönderin:
   ```powershell
   python arac\alan-adi.py https://www.bilmat.com.tr/
   git commit -am "Alan adı: www.bilmat.com.tr"
   git push
   ```

Eski `nevkop.github.io/bilmat-web/` adresi GitHub tarafından yeni adrese kendiliğinden yönlendirilir; daha önce paylaşılan bağlantılar çalışmaya devam eder. Sürüm bilgisi ve "Neler yeni?" GitHub API'sinden okunduğu için alan adı değişikliğinden etkilenmez.

## Notlar

- Ekran görüntüleri sahte isimli demo veritabanının kopyasından alındı; gerçek öğretmen/okul adı yoktur.
- Kurulum dosyası bağlantısı: `github.com/nevkop/bilmat-surumler` sürüm sayfası.

## 3D site (2026-11-29'dan beri ana sayfa)

- `index.html` — 3D tanıtım (kaydırdıkça ilerleyen Three.js sahnesi), `dene.html` — etkileşimli öğretici "Dene",
  `klasik.html` — eski sayfa (Sade görünüm / Klasik sayfa bağlantıları; arama motorlarına kapalı).
- Elle yazılmış CSS: `assets/css/deneyim.css`, `assets/css/dene.css` (Tailwind gerekmez). `site.css` yalnız klasik sayfa için.
- Kaynak: `arac/3d/*.js`; derleme: `node aracd-derle.mjs` (ders-dagitim'deki rolldown ile küçültür, `assets/js/3d/` üretir,
  sayfalardaki `?v=` özetlerini yeniler). Three.js r187 `arac/vendor/three/` (npm resmî paketi, MIT); CDN yok.
- Sürüm / indirme / "Neler yeni?" yine `assets/js/main.js` ile otomatik.
- Eski sitenin yedeği: etiket `eski-site-2026-11-29` ve dal `eski-site`. Geri dönmek gerekirse:
  `git checkout eski-site-2026-11-29 -- index.html` yerine en kolayı `klasik.html`'i `index.html` olarak geri adlandırmaktır.

