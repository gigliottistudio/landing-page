"""Gera as imagens da landing page a partir dos arquivos-fonte do estúdio.

Uso (a partir da raiz do repo, com a pasta gigliotti-studio ao lado):
    python tools/build_assets.py
Requer Pillow. Os caminhos-fonte ficam em SRC; mude-os se a estrutura mudar.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
STUDIO = ROOT.parent  # E:\Projects\gigliotti-studio
OUT = ROOT / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)

WC = STUDIO / "warcat-td"
SRC = {
    "emblem": WC / "steam/imagens/avatares/avatar-emblema-pixel-512.png",
    "studio-hall": STUDIO / "blender/youtube/gt_studio_capa_youtube_2560x1440.jpg",
    "warcat-keyart": WC / "itch/imagens/key-art-1280x720.png",
    "warcat-logo": WC / "steam/imagens/biblioteca-logo-1280.png",
    "warcat-hero": WC / "steam/imagens/biblioteca-hero-3840x1240.png",
    "shot-campaign": WC / "steam/imagens/captura-01-campanha.png",
    "shot-snow": WC / "steam/imagens/captura-02-neve.png",
    "shot-boss": WC / "steam/imagens/captura-03-chefe.png",
    "shot-forest": WC / "steam/imagens/captura-04-floresta.png",
    "shot-autumn": WC / "steam/imagens/captura-05-outono.png",
    "shot-omens": WC / "steam/imagens/captura-06-pressagios.png",
}


def fit(im, width):
    if im.width <= width:
        return im
    h = round(im.height * width / im.width)
    return im.resize((width, h), Image.LANCZOS)


def webp(name, im, width, q=82, lossless=False):
    im = fit(im, width)
    im.save(OUT / f"{name}.webp", "WEBP", quality=q, method=6, lossless=lossless)
    print(f"{name}.webp {im.size}")


def main():
    emblem = Image.open(SRC["emblem"]).convert("RGBA")
    # Pixel art: escala com NEAREST para não borrar.
    for s in (32, 180, 192, 512):
        emblem.resize((s, s), Image.NEAREST if s % 512 == 0 or 512 % s == 0 else Image.LANCZOS).save(ROOT / "assets" / f"icon-{s}.png")
    emblem.resize((256, 256), Image.NEAREST).save(OUT / "emblem-256.png", optimize=True)

    webp("studio-hall", Image.open(SRC["studio-hall"]).convert("RGB"), 1920, q=78)
    webp("warcat-keyart", Image.open(SRC["warcat-keyart"]).convert("RGB"), 1280, lossless=True)
    webp("warcat-logo", Image.open(SRC["warcat-logo"]).convert("RGBA"), 900, lossless=True)
    webp("warcat-hero", Image.open(SRC["warcat-hero"]).convert("RGB"), 1920, q=80)
    for k in ("shot-campaign", "shot-snow", "shot-boss", "shot-forest", "shot-autumn", "shot-omens"):
        webp(k, Image.open(SRC[k]).convert("RGB"), 1280, q=82)

    # Imagem de compartilhamento (Open Graph): 1200x630, JPEG para máxima compatibilidade.
    og = Image.open(SRC["warcat-keyart"]).convert("RGB")
    og = og.resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
    og.save(ROOT / "assets" / "og-image.jpg", quality=86, optimize=True)
    print("og-image.jpg", og.size)


if __name__ == "__main__":
    main()
