"""Webversies van een foto maken met een lichte verbetering (Pillow; staat al op macOS-Python).

Gebruik: python3 scripts/enhance_photo.py <bron.jpg> <uitvoer-prefix> [breedtes...]
Schrijft <uitvoer-prefix>-<breedte>.jpg; nooit groter dan het origineel (de bestandsnaam houdt de stap).

Verbetering (bewust mild, zodat huid en haarkleur natuurlijk blijven; visueel vergeleken op 20 okt 2026):
- iets meer contrast (haalt de doffe waas weg) en een klein beetje meer kleur
- verscherpen na het verkleinen (verkleinen maakt beelden zachter)
Automatisch contrast is getest en bewust weggelaten: dat maakte huid te oranje.
"""

import sys

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

CONTRAST = 1.08
COLOR = 1.04
BRIGHTNESS = 1.0
QUALITY = 72


def enhance(img: Image.Image) -> Image.Image:
    img = ImageEnhance.Contrast(img).enhance(CONTRAST)
    img = ImageEnhance.Color(img).enhance(COLOR)
    img = ImageEnhance.Brightness(img).enhance(BRIGHTNESS)
    return img


def main() -> None:
    src, prefix, *steps = sys.argv[1:]
    widths = [int(s) for s in steps] or [480, 800, 1200]
    base = enhance(ImageOps.exif_transpose(Image.open(src)).convert("RGB"))
    for step in widths:
        width = min(step, base.width)
        height = round(base.height * width / base.width)
        out = base.resize((width, height), Image.LANCZOS) if width != base.width else base.copy()
        out = out.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
        out.save(f"{prefix}-{step}.jpg", "JPEG", quality=QUALITY, optimize=True, progressive=True)


if __name__ == "__main__":
    main()
