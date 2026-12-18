"""Web sürümünden (index.html) uygulama sürümünü üretir.

Kullanım: python3 tools/build_app.py desktop|android HEDEF_KLASÖR
- Google Fonts yerine pakete gömülü yazı tiplerini kullanır (internetsiz çalışır)
- Sayfaya hangi uygulamada çalıştığını söyler (window.BUTCEM_APP)
- Web'e özgü service worker ve manifest etiketlerini çıkarır
- android: Capacitor eklentilerini yükleyen cap.js'i ekler
"""
import os, re, shutil, sys

variant, out = sys.argv[1], sys.argv[2]
assert variant in ("desktop", "android")
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(os.path.join(root, "index.html"), encoding="utf-8").read()

s, n = re.subn(r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\n<link href="https://fonts\.googleapis\.com/css2[^"]*" rel="stylesheet">', '<link rel="stylesheet" href="fonts.css">', s)
assert n == 1, "font link not found"
s, n = re.subn(r'<script>if\("serviceWorker" in navigator.*?</script>\n', "", s)
assert n == 1, "sw script not found"
s = re.sub(r'<link rel="manifest"[^>]*>\n', "", s)
head = f'<script>window.BUTCEM_APP="{variant}"</script>\n'
if variant == "desktop":
    head += '<script src="neutralino.js"></script>\n'
if variant == "android":
    head += '<script src="cap.js"></script>\n'
s = s.replace("</head>", head + "</head>", 1)

os.makedirs(out, exist_ok=True)
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(s)
shutil.copy(os.path.join(root, "fonts.css"), out)
shutil.copytree(os.path.join(root, "fonts"), os.path.join(out, "fonts"), dirs_exist_ok=True)
for f in ("icon-192.png", "icon-512.png"):
    shutil.copy(os.path.join(root, f), out)
print("built", variant, "->", out)
