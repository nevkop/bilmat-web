"""BİLMAT web — sitenin adresini (alan adını) değiştirir.

Sayfadaki bütün bağlantılar görelidir; yalnız paylaşım önizlemesi (WhatsApp vb.) için gereken
üç satır tam adres içerir: canonical, og:url, og:image. Bu betik onları yeni adrese çevirir.

    python arac\\alan-adi.py https://www.ornek.com.tr/

Adres https:// ile başlamalı ve / ile bitmelidir (alt klasörde yayınlanıyorsa .../klasor/).
"""
import pathlib
import re
import sys

if len(sys.argv) != 2 or not re.fullmatch(r'https://[A-Za-z0-9.-]+(/[A-Za-z0-9._~-]+)*/', sys.argv[1]):
    sys.exit(__doc__)
yeni = sys.argv[1]

sayfa = pathlib.Path(__file__).resolve().parent.parent / 'index.html'
html = sayfa.read_bytes().decode('utf-8')
m = re.search(r'<link rel="canonical" href="([^"]+)">', html)
if not m:
    sys.exit('index.html içinde canonical satırı bulunamadı.')
eski = m.group(1)
if eski == yeni:
    sys.exit('Adres zaten ' + yeni)

adet = html.count(eski)
sayfa.write_bytes(html.replace(eski, yeni).encode('utf-8'))
print(f'{eski}  ->  {yeni}  ({adet} yer değişti)')
