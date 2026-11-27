// BİLMAT web — assets/css/site.css üretici.
// index.html'deki Tailwind sınıflarını ve arac/tailwind-girdi.css'i okuyup tek, statik bir CSS dosyası yazar.
// Kullanım (bilmat-web klasöründe):  ..\ders-dagitim\node_modules\electron\dist\electron.exe arac\css-uret.cjs
// Gizli bir Electron penceresinde Tailwind'in resmî tarayıcı derleyicisini (jsDelivr) bir kez çalıştırır;
// yayındaki sitede Tailwind betiği YOKTUR, yalnız üretilen site.css kullanılır.
const { app, BrowserWindow } = require('electron')
const fs = require('fs')
const path = require('path')
const os = require('os')

const KOK = path.resolve(__dirname, '..')
const TW = 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4'

app.whenReady().then(async () => {
  const html = fs.readFileSync(path.join(KOK, 'index.html'), 'utf8')
  const girdi = fs.readFileSync(path.join(__dirname, 'tailwind-girdi.css'), 'utf8')
  const govde = html.slice(html.indexOf('<body'), html.lastIndexOf('</body>'))
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/\s(src|srcset)="[^"]*"/g, '') // görseller yüklenmesin; sınıfları kalsın
  const sayfa = `<!doctype html><html><head><meta charset="utf-8">
<script src="${TW}"></script>
<style type="text/tailwindcss">@import "tailwindcss";\n${girdi}</style></head>${govde}</body></html>`
  const gecici = path.join(os.tmpdir(), 'bilmat-web-css-' + process.pid + '.html')
  fs.writeFileSync(gecici, sayfa)

  const win = new BrowserWindow({ show: false, width: 1440, height: 900 })
  await win.loadFile(gecici)
  let css = ''
  for (let i = 0; i < 40 && !css; i++) {
    await new Promise((r) => setTimeout(r, 500))
    css = await win.webContents.executeJavaScript(`[...document.querySelectorAll('style:not([type])')].map(s => s.textContent).sort((a, b) => b.length - a.length)[0] || ''`)
    if (!/\.sekme/.test(css)) css = ''
  }
  fs.unlinkSync(gecici)
  if (!css) { console.error('CSS üretilemedi (internet bağlantısını denetleyin).'); app.exit(1); return }
  const bas = `/* BİLMAT web — Tailwind CSS v4 ile üretildi (${new Date().toISOString().slice(0, 10)}). Elle düzenlemeyin: arac/tailwind-girdi.css + arac/css-uret.cjs */\n`
  fs.writeFileSync(path.join(KOK, 'assets', 'css', 'site.css'), bas + css)
  console.log('site.css yazıldı:', Math.round(css.length / 1024), 'KB')
  app.exit(0)
})
