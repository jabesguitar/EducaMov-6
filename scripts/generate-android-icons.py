from pathlib import Path
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
source=ROOT/'design-assets/educamov-icon.png'
if not source.exists():
    raise SystemExit('ERRO: arquivo design-assets/educamov-icon.png não encontrado.')
im=Image.open(source).convert('RGBA')
bbox=im.getchannel('A').getbbox()
if bbox: im=im.crop(bbox)
def square(size,scale=.82,bg=(233,224,208,255)):
    canvas=Image.new('RGBA',(size,size),bg)
    art=im.copy();art.thumbnail((int(size*scale),int(size*scale)),Image.Resampling.LANCZOS)
    canvas.alpha_composite(art,((size-art.width)//2,(size-art.height)//2))
    return canvas
brand=ROOT/'public/brand';brand.mkdir(parents=True,exist_ok=True)
square(1024,.94,(0,0,0,0)).save(brand/'icon-1024.png',optimize=True)
square(192,.80).save(brand/'pwa-icon-192.png',optimize=True)
square(512,.80).save(brand/'pwa-icon-512.png',optimize=True)
square(512,.68).save(brand/'pwa-icon-maskable-512.png',optimize=True)
res=ROOT/'android/app/src/main/res'
for density,size in [('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)]:
    d=res/f'mipmap-{density}';d.mkdir(parents=True,exist_ok=True)
    square(size,.82).save(d/'ic_launcher.png',optimize=True)
    square(size,.82).save(d/'ic_launcher_round.png',optimize=True)
    fg=Image.new('RGBA',(size*4,size*4),(0,0,0,0))
    art=im.copy();art.thumbnail((int(size*4*.62),int(size*4*.62)),Image.Resampling.LANCZOS)
    fg.alpha_composite(art,((size*4-art.width)//2,(size*4-art.height)//2))
    fg.save(d/'ic_launcher_foreground.png',optimize=True)
anydpi=res/'mipmap-anydpi-v26';anydpi.mkdir(parents=True,exist_ok=True)
xml='<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/educamov_icon_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>'
(anydpi/'ic_launcher.xml').write_text(xml,encoding='utf-8')
(anydpi/'ic_launcher_round.xml').write_text(xml,encoding='utf-8')
values=res/'values';values.mkdir(parents=True,exist_ok=True)
(values/'educamov-icon-colors.xml').write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="educamov_icon_background">#E9E0D0</color></resources>',encoding='utf-8')
print('Ícones Android/PWA gerados com o emblema aprovado.')
