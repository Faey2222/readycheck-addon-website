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
    """Hero: the top edge of the game screen. The panel stays sharp, the world below it turns blurred and dark,
    so the page can fade it out. Blurring also hides other players' names."""
    full = Image.open(FULL).convert("RGB")
    box = (1160, 0, 3995, 760)  # panel spans x 1330..3830, y 0..~100; centred on it, clear of other UI
    crop = full.crop(box)
    soft = ImageEnhance.Brightness(crop.filter(ImageFilter.GaussianBlur(14))).enhance(0.55)
    # mask: white = sharp. Sharp down to the XP bar, then a short blend into the blurred world.
    mask = Image.new("L", crop.size, 0)
    sharp_to, blend_to = 100, 190
    for y in range(blend_to):
        v = 255 if y < sharp_to else round(255 * (blend_to - y) / (blend_to - sharp_to))
        mask.paste(v, (0, y, crop.width, y + 1))
    top = Image.composite(crop, soft, mask)
    top = top.resize((1800, round(top.height * 1800 / top.width)), Image.LANCZOS)
    top.save(OUT_INGAME / "screen-top.webp", "WEBP", quality=84, method=6)
    print(f"screen-top.webp  {top.width}x{top.height}  {(OUT_INGAME / 'screen-top.webp').stat().st_size // 1024} kB")


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    OUT_INGAME.mkdir(parents=True, exist_ok=True)
    for slot, name in MAP.items():
        save(Image.open(CF / name), OUT / f"{slot}.webp")
    radar()
    ingame()


if __name__ == "__main__":
    main()
