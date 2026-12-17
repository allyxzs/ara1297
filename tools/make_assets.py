#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real shop-window UI: golden striped awning, semicircular
goal gauge, stat cards, shelf cards with goal meters and calendar-pace
ticks, alert pills. Deterministic: fixed fictional demo values.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (20, 16, 10)
PANEL = (46, 36, 18)
LINE = (87, 67, 28)
GOLD = (245, 197, 24)
GOLD2 = (184, 134, 11)
CREAM = (255, 247, 224)
TEXT = (253, 243, 216)
MUTED = (201, 179, 126)
GREEN = (74, 222, 128)
ORANGE = (251, 146, 60)
RED = (248, 113, 113)
DARK = (36, 26, 8)

# (id, name, goal %, pace, status color, needed/day, ticket) — demo values.
SHOPS = [
    ("L1", "Golden Crumb Bakery", 63, 1.15, GOLD, "792.86", "9"),
    ("L2", "Corner Bookstore", 45.56, 0.83, ORANGE, "700", "20"),
    ("L3", "Happy Paws Pet Shop", 75, 1.37, GOLD, "750", "30"),
    ("L4", "Bloom & Stem Florist", 106, 1.93, GREEN, "0", "30"),
    ("L5", "Pedal Works Bike Repair", 33.64, 0.61, RED, "1042.86", "40"),
    ("L6", "Sunrise Coffee", 55, 1.0, GOLD, "835.71", "5"),
    ("L7", "Little Rocket Toys", 49, 0.89, ORANGE, "728.57", "20"),
    ("L8", "Velvet Thread Boutique", 60, 1.09, GOLD, "1000", "50"),
]
EXPECTED = 54.84  # calendar pace on day 17 of 31
ALERTS = [
    ("HIGH", "L5 · Goal at risk", ORANGE),
    ("HIGH", "L5 · Daily target spike", ORANGE),
    ("MEDIUM", "L5 · Pace behind", GOLD),
    ("LOW", "L4 · Goal reached", GREEN),
]


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, fill=1.0, pulse=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # ambient glows
    d.ellipse([w - 520, -260, w + 160, 300], fill=(61, 47, 16, 90))
    d.ellipse([-260, 300, 320, 760], fill=(42, 32, 16, 80))
    # golden striped awning
    x = 0
    i = 0
    while x < w:
        d.rectangle([x, 0, x + 46, 30], fill=GOLD if i % 2 == 0 else DARK)
        x += 46
        i += 1
    d.rectangle([0, 30, w, 34], fill=GOLD2)
    d.text((48, 52), "ARA 1297 · Small Shop Dashboard", font=font(40, True), fill=TEXT)
    d.text((50, 104), "Your shop window in numbers: goal, pace vs calendar, projection, daily target, ticket, margin",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 54, x + 202, 98], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 60, bx + 58, 92], 16, fill=GOLD)
            d.text((bx + 16, 67), lab, font=font(17, True), fill=DARK)
        else:
            d.text((bx + 16, 67), lab, font=font(17, True), fill=MUTED)
    # hero: goal gauge card
    rounded(d, [48, 140, 420, 308], 24, fill=PANEL, outline=LINE, width=2)
    bbox = [124, 150, 344, 370]
    d.arc(bbox, 180, 360, fill=DARK, width=18)
    d.arc(bbox, 180, 180 + 180 * 0.6106 * fill, fill=GOLD, width=18)
    pct = f"{61.06 * fill:.2f}%" if fill < 1 else "61.06%"
    tw = d.textlength(pct, font=font(46, True))
    d.text((234 - tw / 2, 232), pct, font=font(46, True), fill=GOLD)
    lab = "of the combined goal · 127000 / 208000"
    tw = d.textlength(lab, font=font(15))
    d.text((234 - tw / 2, 284), lab, font=font(15), fill=MUTED)
    # hero stats 3x2
    stats = [("231588", "Projected month-end"), ("8045", "Orders"),
              ("11.22%", "Conversion"), ("15.79", "Average ticket"),
              ("8", "Shops tracked"), ("11", "Alerts")]
    sw = (w - 48 - 436 - 2 * 14) // 3
    for i, (v, k) in enumerate(stats):
        x = 436 + (i % 3) * (sw + 14)
        y = 140 + (i // 3) * 86
        rounded(d, [x, y, x + sw, y + 78], 18, fill=PANEL, outline=LINE, width=2)
        d.text((x + 16, y + 10), v, font=font(28, True), fill=GOLD)
        d.text((x + 16, y + 48), k, font=font(14), fill=MUTED)
    # shelf of shop cards 4x2
    cw = (w - 96 - 3 * 16) // 4
    for i, (sid, name, goal, pace, color, need, ticket) in enumerate(SHOPS):
        x = 48 + (i % 4) * (cw + 16)
        y = 326 + (i // 4) * 182
        rounded(d, [x, y, x + cw, y + 168], 20, fill=(54, 42, 20), outline=LINE, width=2)
        d.text((x + 18, y + 12), sid, font=font(15, True), fill=GOLD)
        d.text((x + 18, y + 32), name, font=font(17, True), fill=TEXT)
        d.text((x + 18, y + 58), f"{goal:g}%", font=font(38, True), fill=TEXT)
        d.text((x + 18 + int(d.textlength(f"{goal:g}%", font=font(38, True))) + 8, y + 82),
               "goal", font=font(14), fill=MUTED)
        # goal meter with calendar-pace tick
        rounded(d, [x + 18, y + 108, x + cw - 18, y + 118], 5, fill=DARK)
        bar_end = x + 18 + max(13, (cw - 36) * min(goal, 100) / 100 * fill)
        rounded(d, [x + 18, y + 108, bar_end, y + 118], 5, fill=color)
        tx = x + 18 + (cw - 36) * EXPECTED / 100
        d.rectangle([tx - 1, y + 104, tx + 2, y + 122], fill=CREAM)
        d.text((x + 18, y + 128), f"Pace {pace:g}x", font=font(14), fill=MUTED)
        d.text((x + 18, y + 146), f"Need/day {need}", font=font(14), fill=MUTED)
        d.text((x + cw - 92, y + 146), f"Ticket {ticket}", font=font(14), fill=MUTED)
        if sid == "L5" and pulse:
            r = 8 + pulse * 4
            d.ellipse([x + cw - 30 - r, y + 22 - r, x + cw - 30 + r, y + 22 + r],
                      outline=RED, width=3)
    d.rectangle([48, 682, w - 48, 690], fill=(58, 44, 16))
    # alerts row
    y = 702
    x = 48
    for sev, label, color in ALERTS:
        label_full = f"{sev}  {label}"
        tw = int(d.textlength(label_full, font=font(15, True))) + 36
        if x + tw > w - 48:
            break
        rounded(d, [x, y, x + tw, y + 42], 14, fill=PANEL, outline=LINE, width=2)
        d.rectangle([x, y + 6, x + 6, y + 36], fill=color)
        d.text((x + 18, y + 11), label_full, font=font(15, True), fill=TEXT)
        x += tw + 14
    d.text((48, 758), "Local only · 127.0.0.1:12970 · fictional demo shops · does not replace your POS or accounting",
           font=font(16), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame().save(ASSETS / "print.png")
    frames = []
    for i in range(24):  # ~2.4 s loop: gauge/meters fill, at-risk shop pulses
        f = min(1.0, (i + 1) / 16)
        frames.append(draw_frame(fill=f, pulse=i % 3).resize((768, 480)).convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=100, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()
