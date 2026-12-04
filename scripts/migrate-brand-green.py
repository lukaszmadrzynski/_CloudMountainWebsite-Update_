# -*- coding: utf-8 -*-
"""Move the hardcoded brand green onto the theme token.

The green was written as a literal hex in ~13 components, so changing
content/data/style.json only moved the Tailwind theme token while the
hardcoded `bg-[#5ebb46]` classes stayed on the old colour. This script
replaces every literal with the Tailwind `primary` token (or the shared
PRIMARY constant for inline styles), so there is one source of truth.

Run: python scripts/migrate-brand-green.py
Safe to re-run: it only touches files that still contain a literal.
"""
import io
import os
import re

REPO = r"I:\3. Packaging\Website\_CloudMountainWebsite-Update_ LIVE VERSION"
SRC = os.path.join(REPO, "src")

OLD = "#5ebb46"
HOVER = "#4aa638"
HOVER_DEEP = "#47773d"

# class replacements: arbitrary Tailwind values -> theme tokens
CLASS_RULES = [
    ("hover:bg-[%s]/10" % OLD, "hover:bg-primary/10"),
    ("hover:bg-[%s]/90" % OLD, "hover:bg-primary/90"),
    ("bg-[%s]" % OLD, "bg-primary"),
    ("text-[%s]" % OLD, "text-primary"),
    ("border-[%s]" % OLD, "border-primary"),
    ("hover:text-[%s]" % HOVER, "hover:text-primaryHover"),
    ("hover:bg-[%s]" % HOVER, "hover:bg-primaryHover"),
    ("hover:bg-[%s]" % HOVER_DEEP, "hover:bg-primaryHoverDeep"),
    ("hover:text-[%s]" % HOVER_DEEP, "hover:text-primaryHoverDeep"),
]

# inline-style replacements
STYLE_RULES = [
    ("'2px solid %s'" % OLD, "`2px solid ${PRIMARY}`"),
    ("'%s'" % OLD, "PRIMARY"),
    ("'%s'" % HOVER, "PRIMARY_HOVER"),
    ("'%s'" % HOVER_DEEP, "PRIMARY_HOVER_DEEP"),
]

IMPORT_LINE = "import { PRIMARY } from '../../../utils/theme';"


def rel_depth(path, repo):
    """How many '../' to walk from the file's folder back to src/.

    The file sits at src/<group>/<Name>/index.tsx, so the folder has 4
    parts and we need 3 levels of '../' to land back on src/.
    """
    rel = os.path.relpath(path, repo).replace("\\", "/")
    parts = rel.split("/")
    # parts = [src, group, Name, index.tsx] -> drop src and the filename
    depth = len(parts) - 2
    return "../" * depth if depth else "./"


def add_import(text, path):
    if "utils/theme" in text:
        return text
    lines = text.split("\n")
    last = -1
    for i, l in enumerate(lines[:40]):
        if l.startswith("import ") or l.startswith("} from '") or l.startswith("import{"):
            last = i
    if last == -1:
        lines.insert(0, IMPORT_LINE)
        lines.insert(1, "")
        return "\n".join(lines)
    depth = rel_depth(path, REPO)
    imp = "import { PRIMARY } from '%sutils/theme';" % depth
    lines.insert(last + 1, imp)
    return "\n".join(lines)


def process(path):
    raw = io.open(path, "rb").read()
    bom = raw.startswith(b"\xef\xbb\xbf")
    text = raw.decode("utf-8-sig")
    nl = "\r\n" if "\r\n" in text else "\n"
    body = text.replace("\r\n", "\n")

    original = body
    for a, b in CLASS_RULES:
        body = body.replace(a, b)
    for a, b in STYLE_RULES:
        body = body.replace(a, b)

    if body == original:
        return None

    # a file that now uses the PRIMARY constant needs the import
    # (never the theme module itself - it defines PRIMARY)
    if (os.path.basename(path) != "theme.ts"
            and "PRIMARY" in body and "utils/theme" not in body):
        body = add_import(body, path)

    out = body.replace("\n", nl) if nl != "\n" else body
    data = out.encode("utf-8")
    if bom:
        data = b"\xef\xbb\xbf" + data
    io.open(path, "wb").write(data)
    return (original.count(OLD) + original.count(HOVER) + original.count(HOVER_DEEP),
            body.count(OLD) + body.count(HOVER) + body.count(HOVER_DEEP))


def main():
    changed = 0
    total = 0
    for root, dirs, files in os.walk(SRC):
        for fn in sorted(files):
            if not fn.endswith(".tsx") and not fn.endswith(".ts"):
                continue
            p = os.path.join(root, fn)
            r = process(p)
            if r:
                before, after = r
                changed += 1
                total += before
                rel = os.path.relpath(p, REPO).replace("\\", "/")
                print("%-62s %d -> %d literal(s) left" % (rel, before, after))
    print("\n%d file(s) changed, %d literal(s) replaced" % (changed, total))


if __name__ == "__main__":
    main()
