"""BİLMAT web — assets/surumler.json yedeğini yeniler.

Sayfa sürüm bilgisini ve "Neler yeni?" bölümünü her açılışta GitHub'dan okur.
GitHub'a ulaşılamazsa (sınır, kesinti) bu dosya kullanılır. Arada bir yenilemek yeter:

    python arac\\surum-yedek.py
"""
import json
import pathlib
import urllib.request

API = 'https://api.github.com/repos/nevkop/bilmat-surumler/releases?per_page=8'
HEDEF = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'surumler.json'

istek = urllib.request.Request(API, headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'bilmat-web-arac'})
with urllib.request.urlopen(istek, timeout=30) as yanit:
    veri = json.load(yanit)

liste = []
for r in veri:
    if r.get('draft') or r.get('prerelease'):
        continue
    liste.append({
        'tag_name': r['tag_name'],
        'published_at': r['published_at'],
        'body': (r.get('body') or '').replace('\r\n', '\n'),
        'assets': [{'name': a['name'], 'size': a['size'], 'browser_download_url': a['browser_download_url']}
                   for a in r.get('assets', []) if a['name'].lower().endswith('.exe')],
    })
    if len(liste) == 6:
        break

HEDEF.write_text(json.dumps(liste, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'{HEDEF.name} yazıldı: {len(liste)} sürüm, en yenisi {liste[0]["tag_name"] if liste else "-"}')
