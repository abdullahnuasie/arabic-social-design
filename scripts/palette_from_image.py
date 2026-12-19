#!/usr/bin/env python3
"""Pull a usable palette out of a logo, product photo or a screenshot of a brand's feed.

    python3 palette_from_image.py logo.png              # 6 colours, most used first
    python3 palette_from_image.py feed.jpg --count 8
    python3 palette_from_image.py logo.png --css        # also print :root tokens to paste

Prints hex, share of the image, and a role hint (background / ink / accent) based on lightness
and saturation. Transparent pixels and near-identical shades are merged away. Needs Pillow.
"""
import argparse
import colorsys
import sys

from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--count", type=int, default=6)
    ap.add_argument("--css", action="store_true")
    a = ap.parse_args()

    im = Image.open(a.image).convert("RGBA")
    im.thumbnail((400, 400))
    px = [p[:3] for p in im.getdata() if p[3] > 200]
    if not px:
        sys.exit("no opaque pixels")
    flat = Image.new("RGB", (len(px), 1))
    flat.putdata(px)
    q = flat.quantize(colors=max(a.count * 3, 12), method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    counts = sorted(q.getcolors(), reverse=True)
    total = sum(c for c, _ in counts)

    picked = []
    for c, idx in counts:
        rgb = tuple(pal[idx * 3: idx * 3 + 3])
        if any(sum((x - y) ** 2 for x, y in zip(rgb, p[1])) < 22 ** 2 for p in picked):
            continue
        picked.append((c / total, rgb))
        if len(picked) == a.count:
            break

    rows = []
    for share, (r, g, b) in picked:
        h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
        role = "background" if l > 0.86 else "ink" if l < 0.22 else ("accent" if s > 0.45 else "neutral/secondary")
        hx = f"#{r:02X}{g:02X}{b:02X}"
        rows.append((hx, share, role, l, s))
        print(f"{hx}  {share * 100:5.1f}%  {role}")

    if a.css:
        bg = next((r for r in rows if r[2] == "background"), ("#FFFFFF",))[0]
        ink = next((r for r in rows if r[2] == "ink"), ("#1A1A1A",))[0]
        acc = max(rows, key=lambda r: r[4])[0]
        print(f"\n:root {{ --bg: {bg}; --ink: {ink}; --accent: {acc}; }}  /* check contrast before using */")


if __name__ == "__main__":
    main()
