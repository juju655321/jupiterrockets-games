from pathlib import Path
import re,base64,mimetypes
root=Path('dist')
def data(f):
 return 'data:'+mimetypes.guess_type(f)[0]+';base64,'+base64.b64encode((root/f).read_bytes()).decode()
html=(root/'index.html').read_text()
css=re.sub(r'url\((.*?)\)',lambda m:'url('+data(m[1])+')',(root/'style.css').read_text())
js=(root/'race.js').read_text()
for f in ('chase-a.mp3','chase-b.mp3','sky.webp','rigs.webp'):
 assert f in js
 js=js.replace(f,data(f))
assert 'sand.webp' in js
js='const drSand="'+data('sand.webp')+'";'+js.replace('"sand.webp"','drSand')
assert 'sand.webp' not in js
assert '</script' not in js.lower()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+css+'</style>').replace('<script src="race.js"></script>','<script>'+js+'</script>')
html=html.replace('</body>','<div hidden>'+'\n'.join(p.read_text() for p in [root/'licenses.txt',*(root/'fonts').glob('*.txt')])+'</div></body>')
Path('Dust-Riot-Firestorm.html').write_text(html)
print(len(html))
