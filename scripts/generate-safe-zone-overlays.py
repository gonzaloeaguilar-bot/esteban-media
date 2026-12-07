#!/usr/bin/env python3
"""Generate the three safe-zone overlay PNGs (1080 x 1920, transparent middle).

The margins are Esteban Moreno Media's own working margins, chosen to be
generous. They are NOT platform measurements: none of the platforms' help pages
read on 2026-12-07 gave a pixel figure for the in-app buttons. Keep this file,
lib/tool-answer-pages.ts (SAFE_ZONE) and the page copy in step; the test
app/__tests__/tool-answer-pages.test.ts reads the PNG headers and fails on drift.

Run: python3 scripts/generate-safe-zone-overlays.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
TOP, BOTTOM, SIDE = 250, 670, 120  # keep in step with SAFE_ZONE in lib/tool-answer-pages.ts
OUT = Path(__file__).resolve().parent.parent / "public" / "safe-zones"
FONT = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"

FILES = {
    "instagram-reels-safe-zone-overlay-1080x1920.png": "Instagram Reels",
    "tiktok-safe-zone-overlay-1080x1920.png": "TikTok",
    "youtube-shorts-safe-zone-overlay-1080x1920.png": "YouTube Shorts",
}


def label(draw, xy, text, font, fill=(255, 255, 255, 255), anchor="mm"):
    draw.text(xy, text, font=font, fill=fill, anchor=anchor, stroke_width=4, stroke_fill=(20, 20, 20, 255))


def build(name: str, platform: str) -> None:
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    red = (214, 62, 40, 120)
    d.rectangle([0, 0, W, TOP], fill=red)
    d.rectangle([0, H - BOTTOM, W, H], fill=red)
    d.rectangle([0, TOP, SIDE, H - BOTTOM], fill=red)
    d.rectangle([W - SIDE, TOP, W, H - BOTTOM], fill=red)
    # working area outline
    d.rectangle([SIDE, TOP, W - SIDE, H - BOTTOM], outline=(255, 255, 255, 255), width=6)
    d.rectangle([SIDE + 6, TOP + 6, W - SIDE - 6, H - BOTTOM - 6], outline=(20, 20, 20, 255), width=2)
    # centre lines
    cx, cy = W // 2, TOP + (H - BOTTOM - TOP) // 2
    d.line([cx, TOP + 40, cx, H - BOTTOM - 40], fill=(255, 255, 255, 140), width=2)
    d.line([SIDE + 40, cy, W - SIDE - 40, cy], fill=(255, 255, 255, 140), width=2)
    big = ImageFont.truetype(FONT, 64)
    mid = ImageFont.truetype(FONT, 40)
    small = ImageFont.truetype(FONT, 32)
    label(d, (cx, 50), platform, big)
    label(d, (cx, 108), "1080 x 1920 (9:16) overlay", mid)
    label(d, (cx, 156), "Esteban Moreno Media working margin", small)
    label(d, (cx, cy - 30), "KEEP CAPTIONS AND FACES HERE", mid)
    label(d, (cx, cy + 30), f"{W - 2 * SIDE} x {H - TOP - BOTTOM} px", mid)
    label(d, (cx, TOP - 32), f"top {TOP} px kept clear", small)
    label(d, (cx, H - BOTTOM + 60), f"bottom {BOTTOM} px kept clear", mid)
    label(d, (cx, H - BOTTOM + 120), "preview in the app before you publish", small)
    label(d, (cx, H - 60), "estebanmorenomedia.com", small)
    for x in (SIDE // 2, W - SIDE // 2):
        label(d, (x, cy), f"{SIDE}", small)
    img.save(OUT / name, optimize=True)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for file, platform in FILES.items():
        build(file, platform)
        print("wrote", OUT / file)
