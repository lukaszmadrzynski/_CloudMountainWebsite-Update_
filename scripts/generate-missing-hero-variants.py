"""
Generate the missing hero image variants: -sm (640w), -md (1024w),
-lg (1280w) and -xl (1600w).

Why this exists
---------------
The hero srcset is built by ONE shared helper, srcSetFor() in
src/utils/image-dims.ts. Every hero component calls it, so a new width only
has to be added here and there - not in 18 page files.

Before this script the ladder stopped at 1024w, so a visitor on a 1440px
laptop was handed the full 1920w/2400w file (average 470 KB, worst 669 KB)
because no intermediate step existed. -lg and -xl close that gap.

A file is treated as part of a hero family when it already has an -sm or -md
sibling: that is the existing marker for "this image is served as a
responsive hero". The family base is the sibling without a variant suffix.

Run:  python scripts/generate-missing-hero-variants.py
Safe to re-run: existing files are never overwritten, and images are never
upscaled.
"""
import os
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
PUBLIC = REPO / "public" / "images"

# (width, filename suffix)
WIDTHS = [(640, "-sm"), (1024, "-md"), (1280, "-lg"), (1600, "-xl")]

# Hero families that may not have their -sm/-md siblings yet, so they cannot
# be detected by the sibling rule. Kept from the original script.
EXTRA_TARGETS = [
    "pages/why-us/Why-Us-Hero.webp",
    "pages/contact-us/Contact-Us-Hero.webp",
    "pages/partner-with-us/Partner-With-Us-Hero.webp",
    "pages/home/cm-hero-optimized.webp",
    "pages/ecotours-listing/HERO-Ecotours.webp",
]

WEBP_QUALITY = 80


def is_variant(name: str) -> bool:
    return any(name.endswith(f"{suffix}.webp") for _, suffix in WIDTHS)


def generate(src: Path, widths) -> list:
    out_paths = []
    with Image.open(src) as im:
        for w, suffix in widths:
            out = src.with_name(f"{src.stem}{suffix}{src.suffix}")
            if out.exists():
                continue
            if im.width <= w:
                print(f"  SKIP {out.name}: source {im.width}px <= {w}px (no upscale)")
                continue
            ratio = w / im.width
            h = round(im.height * ratio)
            resized = im.resize((w, h), Image.LANCZOS)
            resized.save(out, "WEBP", quality=WEBP_QUALITY, method=6)
            print(f"  WROTE {out.name} ({w}x{h}, {out.stat().st_size:,} bytes)")
            out_paths.append(out)
    return out_paths


def find_families():
    """Return every base image that is part of a responsive hero family."""
    families = []
    for root, _dirs, files in os.walk(PUBLIC):
        for fn in sorted(files):
            if not fn.endswith(".webp") or is_variant(fn):
                continue
            p = Path(root) / fn
            if any(p.with_name(f"{p.stem}{suffix}.webp").exists() for _, suffix in WIDTHS):
                families.append(p)
    for rel in EXTRA_TARGETS:
        p = PUBLIC / rel
        if p.exists():
            families.append(p)
    # de-duplicate, keep a stable order
    seen = set()
    unique = []
    for p in families:
        key = str(p).lower()
        if key not in seen:
            seen.add(key)
            unique.append(p)
    return sorted(unique)


def main():
    print(f"PUBLIC = {PUBLIC}")
    families = find_families()
    print(f"found {len(families)} hero family/families")
    total = 0
    for src in families:
        rel = src.relative_to(PUBLIC).as_posix()
        print(f"\n{rel} (source {src.stat().st_size:,} bytes):")
        total += len(generate(src, WIDTHS))
    print(f"\nDone. wrote {total} new variant(s).")


if __name__ == "__main__":
    main()
