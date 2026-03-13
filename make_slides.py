"""Generate one PNG per slide for the 30-second news video."""
# /// script
# requires-python = ">=3.9"
# dependencies = ["pillow"]
# ///

import sys, json, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080
BG   = (17, 17, 17)
FG   = (255, 255, 255)

slides = json.loads(sys.stdin.read())

def best_font(size):
    candidates = [
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/Library/Fonts/Arial.ttf",
    ]
    for p in candidates:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            pass
    return ImageFont.load_default()

out_dir = Path(sys.argv[1])
out_dir.mkdir(parents=True, exist_ok=True)

for idx, slide in enumerate(slides):
    img  = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)
    font = best_font(slide["fontSize"])

    # Word-wrap each logical line to fit width (max 80% of frame width)
    wrapped = []
    for line in slide["lines"]:
        chars = max(1, int(len(line) * W * 0.80 / (slide["fontSize"] * 0.6)))
        wrapped.extend(textwrap.wrap(line, width=chars) or [line])

    line_h = int(slide["fontSize"] * 1.45)
    total_h = len(wrapped) * line_h
    y = (H - total_h) // 2

    for text in wrapped:
        bbox = draw.textbbox((0, 0), text, font=font)
        x = (W - (bbox[2] - bbox[0])) // 2
        draw.text((x, y), text, font=font, fill=FG)
        y += line_h

    out_path = out_dir / f"slide_{idx:02d}.png"
    img.save(out_path)
    print(f"  wrote {out_path}", flush=True)
