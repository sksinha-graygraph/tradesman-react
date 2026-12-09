"""Generate WebP assets and responsive sizes. Requires Pillow (pip install Pillow).

Original files remain available for existing external links. Run after adding or
replacing source images; unchanged images are reused. Source references are
updated to the generated, content-versioned assets.
"""
from pathlib import Path
from hashlib import sha256
import json
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "public/assets"
OUTPUT = ASSETS / "optimized"
OUTPUT.mkdir(exist_ok=True)
manifest = {}
replacements = {}
before = after = 0

for source in sorted(ASSETS.iterdir()):
    if source.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
        continue
    digest = sha256(source.read_bytes() + b"webp-q80-v1").hexdigest()[:10]
    name = f"{source.stem}.{digest}"
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image)
        image.thumbnail((1920, 1920), Image.Resampling.LANCZOS)
        if image.mode not in {"RGB", "RGBA"}:
            image = image.convert("RGBA" if "transparency" in image.info else "RGB")
        width, height = image.size
        widths = [w for w in (480, 960, 1280, 1600) if w < width] + [width]
        for target_width in widths:
            suffix = "" if target_width == width else f"-{target_width}w"
            target = OUTPUT / f"{name}{suffix}.webp"
            if not target.exists():
                resized = image if target_width == width else image.resize(
                    (target_width, round(height * target_width / width)), Image.Resampling.LANCZOS)
                resized.save(target, "WEBP", quality=80, method=6)
    url = f"/assets/optimized/{name}.webp"
    manifest[url] = [width, height, widths]
    replacements[f"/assets/{source.name}"] = url
    before += source.stat().st_size
    after += (ROOT / "public" / url.lstrip("/")).stat().st_size

# On subsequent runs, replace the previous content version too.
manifest_path = ROOT / "src/data/imageDimensions.json"
if manifest_path.exists():
    for old_url in json.loads(manifest_path.read_text()):
        old_stem = re.sub(r"\.[a-f0-9]{10}\.webp$", "", old_url.rsplit("/", 1)[-1])
        for original, new_url in list(replacements.items()):
            if Path(original).stem == old_stem:
                replacements[old_url] = new_url
                break

for source in (ROOT / "src").rglob("*"):
    if source.suffix not in {".jsx", ".js", ".css"}:
        continue
    text = source.read_text(encoding="utf-8")
    updated = text
    for original, optimized in replacements.items():
        updated = updated.replace(original, optimized)
    if updated != text:
        source.write_text(updated, encoding="utf-8")

manifest_path.write_text(json.dumps(manifest, separators=(",", ":")) + "\n", encoding="utf-8")
print(f"{len(manifest)} images: {before:,} -> {after:,} bytes ({100 * (1 - after / before):.1f}% smaller at largest size)")
