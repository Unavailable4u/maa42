#!/usr/bin/env python3
"""Regenerate the per-page share images in apps/web/public/og/ (1200x630 PNG).

Optional maintainer tool, NOT part of `npm run build`: the PNGs are committed. Run it after changing a headline in
scripts/og/pages.json (the headlines are the pages' own H1s). Needs Python 3 and Playwright with Chromium:

    pip install playwright && playwright install chromium
    python3 apps/web/scripts/og/generate.py

It draws the official logo (brand/) and Plus Jakarta Sans (the site's own font, from node_modules) into scripts/og/template.html
and takes a screenshot of it.
"""
import html
import json
import pathlib

from playwright.sync_api import sync_playwright

here = pathlib.Path(__file__).resolve().parent
web = here.parents[1]
repo = web.parents[1]
font = repo / "node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2"
lockup = repo / "brand/logo-lockup.svg"
mark = repo / "brand/logo-mark.svg"
out = web / "public/og"

spec = json.loads((here / "pages.json").read_text())
template = (here / "template.html").read_text()
out.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
    for item in spec["pages"]:
        page_html = (
            template.replace("__FONT__", font.as_uri())
            .replace("__LOCKUP__", lockup.as_uri())
            .replace("__MARK__", mark.as_uri())
            .replace("__EYEBROW__", html.escape(item["eyebrow"]))
            .replace("__BEFORE__", html.escape(item["before"]))
            .replace("__BOLD__", html.escape(item["bold"]))
            .replace("__AFTER__", html.escape(item["after"]))
            .replace("__FOOTER__", html.escape(spec["footer"]))
        )
        tmp = here / "_render.html"  # file:// URLs need a real file next to the assets
        tmp.write_text(page_html)
        page.goto(tmp.as_uri())
        page.evaluate("document.fonts.ready")
        page.screenshot(path=str(out / f"{item['file']}.png"), type="png")
        tmp.unlink()
        print("wrote", out / f"{item['file']}.png")
    browser.close()
