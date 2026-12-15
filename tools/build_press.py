"""Monta os arquivos do press kit (/press/files) a partir das imagens do jogo e do estúdio.

Uso (da raiz do repo, com ../warcat-td e ../blender ao lado):  python tools/build_press.py
Gera os PNGs originais para download, miniaturas WebP e um .zip com tudo.
"""
from pathlib import Path
import shutil, zipfile
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
WC = ROOT.parent / "warcat-td"
OUT = ROOT / "press" / "files"
THUMB = ROOT / "press" / "thumbs"
for d in (OUT, THUMB):
    shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)

# (nome no kit, origem, grupo)
FILES = [
    ("warcat-td-screenshot-01-campaign.png", WC / "steam/imagens/captura-01-campanha.png", "shots"),
    ("warcat-td-screenshot-02-snow.png", WC / "steam/imagens/captura-02-neve.png", "shots"),
    ("warcat-td-screenshot-03-boss.png", WC / "steam/imagens/captura-03-chefe.png", "shots"),
    ("warcat-td-screenshot-04-forest.png", WC / "steam/imagens/captura-04-floresta.png", "shots"),
    ("warcat-td-screenshot-05-autumn.png", WC / "steam/imagens/captura-05-outono.png", "shots"),
    ("warcat-td-screenshot-06-omens.png", WC / "steam/imagens/captura-06-pressagios.png", "shots"),
    ("warcat-td-screenshot-07-relic.png", WC / "steam/imagens/captura-07-reliquia.png", "shots"),
    ("warcat-td-key-art-1280x720.png", WC / "itch/imagens/key-art-1280x720.png", "art"),
    ("warcat-td-hero-3840x1240.png", WC / "steam/imagens/biblioteca-hero-3840x1240.png", "art"),
    ("warcat-td-capsule-1232x706.png", WC / "steam/imagens/capsula-principal-1232x706.png", "art"),
    ("warcat-td-capsule-vertical-600x900.png", WC / "steam/imagens/biblioteca-capsula-600x900.png", "art"),
    ("warcat-td-cover-630x500.png", WC / "itch/imagens/cover-630x500.png", "art"),
    ("warcat-td-logo-1280.png", WC / "steam/imagens/biblioteca-logo-1280.png", "logos"),
    ("warcat-td-icon-256.png", WC / "steam/imagens/icone-atalho-256x256.png", "logos"),
    ("gigliotti-studio-seal-512.png", WC / "steam/imagens/avatares/avatar-emblema-pixel-512.png", "logos"),
]

for name, src, group in FILES:
    shutil.copyfile(src, OUT / name)
    im = Image.open(src)
    im.thumbnail((640, 640), Image.NEAREST if group == "logos" else Image.LANCZOS)
    im.save(THUMB / (Path(name).stem + ".webp"), "WEBP", quality=80, method=6)
    print(f"{name} {Image.open(src).size}")

# O vídeo da intro vem do site (assets/video/intro.mp4)
shutil.copyfile(ROOT / "assets/video/intro.mp4", OUT / "gigliotti-studio-intro.mp4")

zpath = OUT / "warcat-td-press-kit.zip"
with zipfile.ZipFile(zpath, "w", zipfile.ZIP_STORED) as z:  # PNG/MP4 já são comprimidos
    for f in sorted(OUT.iterdir()):
        if f != zpath:
            z.write(f, f.name)
print("zip", zpath.stat().st_size)
