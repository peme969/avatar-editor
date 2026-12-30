"""Make the small preview images the item cards use.

Run this after adding PNGs to images/:

    pip install pillow
    python make_thumbs.py
"""
import os

from PIL import Image

IMAGE_DIR = "images"
THUMB_DIR = "thumbs"
SIZE = 256  # cards show images at about 100px, so this stays sharp on phones

os.makedirs(THUMB_DIR, exist_ok=True)

for filename in sorted(os.listdir(IMAGE_DIR)):
    name, ext = os.path.splitext(filename)
    if ext.lower() != ".png":
        continue

    source = os.path.join(IMAGE_DIR, filename)
    thumb = os.path.join(THUMB_DIR, name + ".webp")
    if os.path.exists(thumb) and os.path.getmtime(thumb) >= os.path.getmtime(source):
        continue

    image = Image.open(source).convert("RGBA")
    image.thumbnail((SIZE, SIZE), Image.LANCZOS)
    image.save(thumb, "WEBP", quality=82, method=6)
    print(f"Made {thumb}")
