"""Pack the screenshot into a gate-legal entry.png."""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "build", "raw.png")
OUT = os.path.join(ROOT, "entry.png")
SMALL = os.path.join(ROOT, "build", "at300.png")

im = Image.open(RAW).convert("RGB")
if im.size != (1024, 1024):
    raise SystemExit(f"raw.png is {im.size}, need 1024x1024")

q = im.quantize(colors=256, method=2, dither=Image.Dither.NONE)
q.save(OUT, optimize=True)
size = os.path.getsize(OUT)
if size >= 1_000_000:
    im.save(OUT, optimize=True)
    size = os.path.getsize(OUT)
if size >= 1_000_000:
    raise SystemExit(f"entry.png is {size} bytes")

im.resize((300, 300), Image.Resampling.LANCZOS).save(SMALL, optimize=True)
print(f"entry.png {size} bytes {Image.open(OUT).size} mode {Image.open(OUT).mode}")
