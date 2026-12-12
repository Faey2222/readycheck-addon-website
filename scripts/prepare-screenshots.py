"""Turn Ben's in-game screenshots into the web images the site uses.

Usage (Python 3 with Pillow and numpy):
    python scripts/prepare-screenshots.py [path to the WoW Forever "Screenshots" folder]

Reads curated shots in <Screenshots>/CurseForge/ and full screenshots from <Screenshots>, and writes WebP files to
src/assets/screenshots/<id>.webp (one per slot in src/content/screenshots.ts) and src/assets/ingame/.
Run it again after taking new screenshots; change MAP below when file names change.
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(r"G:/Battle.net/World of Warcraft/_forever_/Screenshots")
CF = SRC / "CurseForge"
FULL = SRC / "WoWScrnShot_112726_195649.jpg"  # Stormwind, panel at the top centre (5120 x 2160)
OUT = ROOT / "src/assets/screenshots"
OUT_INGAME = ROOT / "src/assets/ingame"

# slot id -> file in CurseForge/ (curated crops from 1.8)
MAP = {
    "xpRings": "42-ep-und-ruf-ring-um-die-minimap.png",
    "together": "27-zusammen-questen.png",
    "togetherTurnIn": "28-zusammen-questen-abgabe-hinweis.png",
}

# 2.0.0 shots: full screenshots (5120 x 2160, German client) taken on 12 Dec 2026.
DAY = "WoWScrnShot_121226_"

# slot id -> screenshot with the options window open; the window is found and cut out with a small margin
WINDOW = {
    "panelOptions": "162850",
    "panelElements": "162857",
    "xpMinimap": "163225",
    "warningsBuffs": "163034",
    "warningsConsumables": "163036",
    "lootOptimizer": "162953",
    "lootWeights": "162957",
    "questMarkers": "162939",
    "actionButtons": "162927",
    "tooltip": "162943",
    "minimap": "162935",
    "options": "162839",
}
WINDOW_REF = "162850"
WINDOW_BOX = (1655, 358, 3480, 1763)  # window plus a 15 px margin in the reference shot
LOGO = (1680, 380, 2000, 470)  # logo and title in the reference shot, used to find the window

# slot id -> (screenshot, crop box, boxes to blur: names of other players)
SCENES = {
    "moveMode": ("163112", (1660, 90, 3640, 1400), [(3060, 470, 3180, 515)]),
    "procAlerts": ("162819", (1820, 640, 3260, 1450), []),
    "questCompare": ("164124", (1945, 490, 3070, 1645), [(2725, 635, 2835, 675)]),
    "questMapRing": ("163942", (1188, 232, 3404, 1764), []),
    "questLogTrack": ("163950", (3385, 312, 4375, 1305), []),
}

MAX_W = 1600


def save(im: Image.Image, path: Path, quality: int = 82) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    im.convert("RGB").save(path, "WEBP", quality=quality, method=6)
    print(f"{path.relative_to(ROOT)}  {im.width}x{im.height}  {path.stat().st_size // 1024} kB")


def shot(n: str) -> Image.Image:
    return Image.open(SRC / f"{DAY}{n}.jpg").convert("RGB")


def find_window(im: Image.Image) -> tuple[int, int]:
    """Offset of the options window against the reference shot (it sits a few px lower on some pages)."""
    ref = np.asarray(shot(WINDOW_REF).convert("L").crop(LOGO), dtype=np.float32)
    g = np.asarray(im.convert("L"), dtype=np.float32)
    best = (1e9, 0, 0)
    for dy in range(-60, 61, 2):
        for dx in range(-40, 41, 4):
            x0, y0 = LOGO[0] + dx, LOGO[1] + dy
            d = np.abs(g[y0:y0 + ref.shape[0], x0:x0 + ref.shape[1]] - ref).mean()
            best = min(best, (d, dx, dy))
    return best[1], best[2]


def blur(im: Image.Image, boxes) -> Image.Image:
    for b in boxes:
        im.paste(im.crop(b).filter(ImageFilter.GaussianBlur(10)), b[:2])
    return im


def window_shots() -> None:
    for slot, n in WINDOW.items():
        im = shot(n)
        dx, dy = find_window(im)
        x0, y0, x1, y1 = WINDOW_BOX
        save(im.crop((x0 + dx, y0 + dy, x1 + dx, y1 + dy)), OUT / f"{slot}.webp")


def scenes() -> None:
    for slot, (n, box, hide) in SCENES.items():
        save(blur(shot(n), hide).crop(box), OUT / f"{slot}.webp", quality=86)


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
    # The 1.8 sources (CurseForge/ and the Stormwind shot) are no longer in the folder; their images stay as they are.
    if CF.exists():
        for slot, name in MAP.items():
            save(Image.open(CF / name), OUT / f"{slot}.webp")
        radar()
    else:
        print(f"skipped {', '.join(MAP)} and radar: {CF} is missing, the existing images stay")
    if FULL.exists():
        ingame()
    else:
        print(f"skipped the start image: {FULL.name} is missing, the existing image stays")
    window_shots()
    scenes()


if __name__ == "__main__":
    main()
