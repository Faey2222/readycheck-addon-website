"""Turn Ben's in-game screenshots into the web images the site uses.

Usage (Python 3 with Pillow):
    python scripts/prepare-screenshots.py [path to the WoW Forever "Screenshots" folder]

Reads the curated shots in <Screenshots>/CurseForge/ plus one full screenshot, and writes WebP files to
src/assets/screenshots/<id>.webp (one per slot in src/content/screenshots.ts) and src/assets/ingame/.
Run it again after taking new screenshots; change MAP below when file names change.
"""

import sys
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(r"G:/Battle.net/World of Warcraft/_forever_/Screenshots")
CF = SRC / "CurseForge"
FULL = SRC / "WoWScrnShot_112726_195649.jpg"  # Stormwind, panel at the top centre (5120 x 2160)
OUT = ROOT / "src/assets/screenshots"
OUT_INGAME = ROOT / "src/assets/ingame"

# slot id -> file in CurseForge/
MAP = {
    "panelOptions": "04-optionen-panel.png",
    "panelElements": "05-elemente-geld-und-taschen.png",
    "xpMinimap": "41-ep-leiste-um-die-minimap.png",
    "xpRings": "42-ep-und-ruf-ring-um-die-minimap.png",
    "together": "27-zusammen-questen.png",
    "togetherTurnIn": "28-zusammen-questen-abgabe-hinweis.png",
    "warningsBuffs": "19-warnungen-buffs.png",
    "warningsConsumables": "20-warnungen-verbrauchsgueter.png",
    "lootOptimizer": "16-loot-optimierer.png",
    "lootWeights": "17-loot-optimierer-bewertung.png",
    "questMarkers": "38-questmarker.png",
    "actionButtons": "12-aktionsknoepfe.png",
    "tooltip": "39-tooltip.png",
    "minimap": "14-minimap.png",
    "options": "02-optionen-allgemein.png",
    "moveMode": "40-verschieben-modus.png",
}

MAX_W = 1600


def save(im: Image.Image, path: Path, quality: int = 82) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    im.convert("RGB").save(path, "WEBP", quality=quality, method=6)
    print(f"{path.relative_to(ROOT)}  {im.width}x{im.height}  {path.stat().st_size // 1024} kB")


def scene_backdrop(size: tuple[int, int]) -> Image.Image:
    """A dark, blurred piece of Stormwind as a backdrop for composites."""
    full = Image.open(FULL).convert("RGB")
    piece = full.crop((1400, 700, 3800, 1700)).filter(ImageFilter.GaussianBlur(18))
    piece = ImageEnhance.Brightness(piece).enhance(0.35)
    w, h = size
    k = max(w / piece.width, h / piece.height)
    piece = piece.resize((round(piece.width * k), round(piece.height * k)), Image.LANCZOS)
    left, top = (piece.width - w) // 2, (piece.height - h) // 2
    return piece.crop((left, top, left + w, top + h))


def radar() -> None:
    """Enemy radar: the two warnings above the list, on a blurred scene."""
    target = Image.open(CF / "32-warnung-visiert-dich-an.png").convert("RGB")
    stealth = Image.open(CF / "31-warnung-verstohlenheit.png").convert("RGB")
    lst = Image.open(CF / "30-feindradar-liste.png").convert("RGB")
    # keep the banners only, without the bits of screen around them
    target = target.crop((10, 8, 566, 80))
    stealth = stealth.crop((22, 11, 708, 94))
    w, gap, pad = 800, 26, 40
    h = pad + target.height + gap + stealth.height + gap + lst.height + pad
    canvas = scene_backdrop((w, h))
    y = pad
    for part in (target, stealth, lst):
        canvas.paste(part, ((w - part.width) // 2, y))
        y += part.height + gap
    save(canvas, OUT / "radar.webp", quality=86)


def ingame() -> None:
    """Hero: the real panel strip, and the blurred scene below it."""
    strip = Image.open(CF / "01-panel.png").convert("RGB")
    strip.save(OUT_INGAME / "panel-strip.webp", "WEBP", quality=90, method=6)
    print(f"panel-strip.webp  {strip.width}x{strip.height}")

    full = Image.open(FULL).convert("RGB")
    scene = full.crop((900, 90, 4220, 1300)).filter(ImageFilter.GaussianBlur(10))
    scene = ImageEnhance.Brightness(scene).enhance(0.6)
    scene = scene.resize((1920, round(scene.height * 1920 / scene.width)), Image.LANCZOS)
    scene.save(OUT_INGAME / "scene.webp", "WEBP", quality=62, method=6)
    print(f"scene.webp  {scene.width}x{scene.height}  {(OUT_INGAME / 'scene.webp').stat().st_size // 1024} kB")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    OUT_INGAME.mkdir(parents=True, exist_ok=True)
    for slot, name in MAP.items():
        save(Image.open(CF / name), OUT / f"{slot}.webp")
    radar()
    ingame()


if __name__ == "__main__":
    main()
