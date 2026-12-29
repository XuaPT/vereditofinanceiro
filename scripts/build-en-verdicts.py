#!/usr/bin/env python3
"""Build English verdict data from PT/BR source records plus faithful translations."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

ROOT = Path("/agent/repos/vereditofinanceiro")
sys.path.insert(0, str(ROOT / "scripts"))

from en_copy import EN  # noqa: E402

spec = importlib.util.spec_from_file_location(
    "generate_verdicts", ROOT / "scripts/generate-verdicts.py"
)
mod = importlib.util.module_from_spec(spec)
assert spec.loader
spec.loader.exec_module(mod)


def translate_slides(slides: list[list[str]]) -> list[list[str]]:
    # Keep original slide text; the page states the original language and shows the original images.
    return slides


def main() -> None:
    pt = mod.collect("pt")
    br = mod.collect("br")
    missing = [v["slug"] for v in pt + br if v["slug"] not in EN]
    if missing:
        raise SystemExit(f"missing EN copy: {missing}")

    out = []
    for verdict in pt + br:
        copy = EN[verdict["slug"]]
        prefix = "pt" if verdict["country"] == "Portugal" else "br"
        item = dict(verdict)
        item["slug"] = f"{prefix}-{verdict['slug']}"
        item["title"] = copy["title"]
        item["summary"] = copy["caption"].split("\n")[0][:220]
        item["indexLabel"] = copy["indexLabel"]
        item["body"] = mod.caption_blocks(copy["caption"])
        item["slides"] = translate_slides(verdict["slides"])
        item["sources"] = [{"label": copy["sources"]}]
        href = mod.regulator_href(copy["sources"])
        if href:
            item["sources"][0]["href"] = href
        item["originalLanguage"] = (
            "Portuguese (Portugal)"
            if verdict["country"] == "Portugal"
            else "Portuguese (Brazil)"
        )
        item["country"] = "Portugal" if verdict["country"] == "Portugal" else "Brazil"
        out.append(item)

    mod.write_ts(ROOT / "src/data/verdicts-en.ts", "enVerdicts", out)

    # Refresh English HTML titles/descriptions.
    for item in out:
        raw = item["slug"]
        path = ROOT / f"en/verdicts/{raw}/index.html"
        html = path.read_text(encoding="utf-8")
        # regenerate via existing helper
        origin_slug = raw.split("-", 1)[1]
        origin_prefix = raw.split("-", 1)[0]
        if origin_prefix == "pt":
            hreflang = {
                "en": f"{mod.SITE}/en/verdicts/{raw}/",
                "pt-PT": f"{mod.SITE}/vereditos/{origin_slug}/",
                "x-default": f"{mod.SITE}/vereditos/{origin_slug}/",
            }
        else:
            hreflang = {
                "en": f"{mod.SITE}/en/verdicts/{raw}/",
                "pt-BR": f"{mod.SITE}/br/vereditos/{origin_slug}/",
                "x-default": f"{mod.SITE}/br/vereditos/{origin_slug}/",
            }
        path.write_text(
            mod.html_page(
                lang="en",
                title=f"{item['title']} · Veredito Financeiro",
                description=item["summary"],
                canonical=f"{mod.SITE}/en/verdicts/{raw}/",
                og_image=f"{mod.SITE}{item['coverBase']}/slide-01.jpg",
                script="/src/en/verdicts/main.tsx",
                hreflang=hreflang,
                locale_meta="en_GB",
            ),
            encoding="utf-8",
        )
    print(f"EN {len(out)}")


if __name__ == "__main__":
    main()
