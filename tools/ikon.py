"""Pasang ikon globe dan layar pembuka ke proyek Android buatan Capacitor."""
import glob, os
from PIL import Image

globe = Image.open('tools/globe.png').convert('RGBA')
res = 'android/app/src/main/res'

def kanvas(w, h, d, bg=(255, 255, 255, 255)):
    c = Image.new('RGBA', (w, h), bg)
    c.alpha_composite(globe.resize((d, d), Image.LANCZOS), ((w - d) // 2, (h - d) // 2))
    return c

for d, k in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
    s, f = round(48 * k), round(108 * k)
    for n in ('ic_launcher', 'ic_launcher_round'):
        kanvas(s, s, round(s * .86)).save(f'{res}/mipmap-{d}/{n}.png')
    # ikon adaptif (Android 8+): globe berada di area aman
    kanvas(f, f, round(f * .6), (0, 0, 0, 0)).save(f'{res}/mipmap-{d}/ic_launcher_foreground.png')

os.makedirs(f'{res}/values', exist_ok=True)
with open(f'{res}/values/ic_launcher_background.xml', 'w') as fh:
    fh.write('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#FFFFFF</color></resources>\n')
xml = ('<?xml version="1.0" encoding="utf-8"?>\n'
       '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
       '    <background android:drawable="@color/ic_launcher_background"/>\n'
       '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
       '</adaptive-icon>\n')
os.makedirs(f'{res}/mipmap-anydpi-v26', exist_ok=True)
for n in ('ic_launcher', 'ic_launcher_round'):
    with open(f'{res}/mipmap-anydpi-v26/{n}.xml', 'w') as fh:
        fh.write(xml)

# layar pembuka
for p in glob.glob(f'{res}/drawable*/splash.png'):
    w, h = Image.open(p).size
    kanvas(w, h, round(min(w, h) * .4)).save(p)
print('Ikon dan layar pembuka diganti')
