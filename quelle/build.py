import base64,os,json
import re
game=open('vk.js').read()
game=re.sub(r'/\*@@MOD:(\w+)\*/',lambda m:open(m.group(1)+'.js').read(),game)
open('/tmp/spiel.js','w').write(game)
css=open('ui.css').read().replace('@@FONT',base64.b64encode(open('font.woff2','rb').read()).decode())
html='<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><title>Wikinger-Nächte</title><style>'+css+'</style></head><body>'+open('ui.html').read()+'<script>@@1</script><script>@@6</script><script>window.WORLD=@@3;window.CHARS=@@5;window.HERO3D=@@7</script><script>@@4</script></body></html>'
for k,v in (('@@1',open('three.min.js').read().replace('</script','<\\/script')),('@@3',open('world.json').read()),('@@4',game),('@@5',open('chars.json').read()),('@@6',open('chars/GLTFLoader.js').read().replace('</script','<\\/script')),('@@7',open('hero3d.json').read())): html=html.replace(k,v,1)
os.makedirs('dist',exist_ok=True); open('dist/index.html','w').write(html); print(len(html)//1024,'KB')
# Web-Version: Vollbild vom Startbildschirm, läuft nach dem ersten Laden auch offline
import hashlib,shutil
from PIL import Image
import io
os.makedirs('web',exist_ok=True); v=hashlib.sha1(html.encode()).hexdigest()[:10]
head='<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-180.png"><link rel="icon" href="icon-192.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Wikinger"><meta name="theme-color" content="#0b1013"><meta property="og:title" content="Wikinger-Nächte"><meta property="og:description" content="Tagsüber bauen, nachts kämpfen. Neun Nächte bis zum Winterkönig."><meta property="og:image" content="vorschau.jpg">'
w=html.replace('<title>',head+'<title>',1).replace('</body></html>','<script>if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{})</script></body></html>')
open('web/index.html','w').write(w)
json.dump(dict(name='Wikinger-Nächte',short_name='Wikinger',lang='de',start_url='./',scope='./',display='fullscreen',display_override=['fullscreen','standalone'],orientation='landscape',background_color='#0b1013',theme_color='#0b1013',icons=[dict(src=f'icon-{n}.png',sizes=f'{n}x{n}',type='image/png',purpose='any maskable') for n in(192,512)]),open('web/manifest.webmanifest','w'),ensure_ascii=False)
open('web/sw.js','w').write("const C='wn-%s',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];\nself.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));\nself.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wn-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()));\nself.onfetch=e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))};\n"%v)
open('web/.nojekyll','w').write('')
open('web/README.md','w').write('# Wikinger-Nächte\n\nTagsüber fällst, erntest und baust du an deiner Burg, nachts verteidigst du sie. Neun Nächte bis zum Winterkönig.\n\nLäuft im Browser, am besten quer am Handy.\n\nSpielen: https://xander2308.github.io/wikinger-naechte/\n')
