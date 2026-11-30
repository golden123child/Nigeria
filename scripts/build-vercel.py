#!/usr/bin/env python3
"""Build a Vercel-deployable variant of the FWA Nigeria page.

Strategy: the deployment payload is a single index.html whose only job is to
reference every asset (CSS, JS, fonts, illustrations) from the public GitHub
raw URL of the same branch. The deployed page therefore runs the exact repo
code byte-for-byte; Vercel serves the shell, GitHub serves the assets.
No binary uploads and no CDN version drift.

For final production, connect the repo to the Vercel project in the Vercel
dashboard (Import Git Repository) and serve everything first-party instead.

Usage: python3 scripts/build-vercel.py > vercel-dist/index.html
"""
import re
import sys

BRANCH = "arena/2f0439b1-nigeria"
RAW = f"https://raw.githubusercontent.com/golden123child/Nigeria/{BRANCH}"


def read(path: str) -> str:
    with open(path, "r", encoding="utf-8") as f:
        return f.read()


def main() -> None:
    html = read("index.html")

    # every local src/href -> GitHub raw (css, js, images, favicon)
    # excludes absolute URLs, anchors, mailto and data: URIs
    def to_raw(match: "re.Match[str]") -> str:
        attr, path = match.group(1), match.group(2)
        return f'{attr}="{RAW}/{path}"'

    html = re.sub(r'\b(src|href)="((?!https?://|mailto:|#|data:)[^"]+)"', to_raw, html)

    # og:image is a content attribute (not src/href) — rewrite manually
    html = html.replace('content="images/hero-panel.png"', f'content="{RAW}/images/hero-panel.png"')

    sys.stdout.write(html)


if __name__ == "__main__":
    main()
