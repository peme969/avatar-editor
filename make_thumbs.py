"""Get the item art ready for the editor.

GitHub runs this for you after every push to main that touches images/ or
index.html (see .github/workflows/thumbnails.yml). To run it yourself:

    pip install pillow
    python make_thumbs.py

For every item card in index.html it:
  1. makes a small thumbnail in thumbs/ if the PNG is new or has changed
  2. points the card at the thumbnail and the full image
  3. adds ?v=... to both, which changes when the PNG does, so browsers
     fetch the new art instead of showing an old copy
"""
import hashlib
import os
import re
from urllib.parse import unquote

from PIL import Image

PAGE = "index.html"
SIZE = 256  # cards show images at about 100px, so this stays sharp on phones

IMG_TAG = re.compile(r"<img\b[^>]*>")
IMAGE_PATH = re.compile(
    r"^(?:(?:https://raw\.githubusercontent\.com/peme969/avatar-editor/"
    r"(?:refs/heads/)?main)?/|\./)?images/([^?#]+)\.png(?:\?v=(\w+))?$"
)


def attribute(tag, name):
    match = re.search(rf'(\s){name}="([^"]*)"', tag)
    return match.group(2) if match else None


def set_attribute(tag, name, value):
    return re.sub(rf'(\s{name}=)"[^"]*"', lambda m: f'{m.group(1)}"{value}"', tag, count=1)


def make_thumb(source, thumb):
    os.makedirs(os.path.dirname(thumb), exist_ok=True)
    image = Image.open(source).convert("RGBA")
    image.thumbnail((SIZE, SIZE), Image.LANCZOS)
    image.save(thumb, "WEBP", quality=82, method=6)
    print(f"Made {thumb}")


versions = {}
done = set()


def update_card(match):
    tag = match.group(0)
    if "item-img" not in (attribute(tag, "class") or "").split():
        return tag

    path = attribute(tag, "data-full") or attribute(tag, "src") or ""
    found = IMAGE_PATH.match(path)
    if not found:
        return tag  # hosted somewhere else, so leave it alone
    name, old_version = found.groups()

    source = f"images/{unquote(name)}.png"
    thumb = f"thumbs/{unquote(name)}.webp"
    if not os.path.exists(source):
        print(f"::warning::{PAGE} uses {source}, but that file doesn't exist")
        return tag

    if source not in versions:
        with open(source, "rb") as file:
            versions[source] = hashlib.sha256(file.read()).hexdigest()[:8]
    version = versions[source]

    if source not in done and (version != old_version or not os.path.exists(thumb)):
        make_thumb(source, thumb)
    done.add(source)

    full = f"images/{name}.png?v={version}"
    tag = set_attribute(tag, "src", f"thumbs/{name}.webp?v={version}")
    if attribute(tag, "data-full") is None:
        tag = re.sub(
            r'(\s+)(src="[^"]*")',
            lambda m: f'{m.group(1)}{m.group(2)}{m.group(1)}data-full="{full}"',
            tag,
            count=1,
        )
    else:
        tag = set_attribute(tag, "data-full", full)
    if attribute(tag, "loading") is None:
        tag = re.sub(r'(\s+)(src=")', r'\1loading="lazy"\1\2', tag, count=1)
    return tag


with open(PAGE, encoding="utf-8", newline="") as file:
    page = file.read()

updated = IMG_TAG.sub(update_card, page)

if updated != page:
    with open(PAGE, "w", encoding="utf-8", newline="") as file:
        file.write(updated)
    print(f"Updated {PAGE}")
else:
    print("Everything is up to date")
