#!/usr/bin/env python3
"""Generate English international verdict data, HTML pages and sitemap entries."""

from __future__ import annotations

import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path

STORE = Path("/cursor/stores/store-4fc505b1-8b90-4763-be68-a458df585392/vereditos-site/int")
ROOT = Path("/agent/repos/vereditofinanceiro")
SITE = "https://vereditofinanceiro.com"

META = {
    "reality-tv-forex": {
        "country": "UK",
        "regulator": "FCA",
        "category": "trading",
        "date": "20/02/2026",
        "dateIso": "2026-02-20",
    },
    "aaron-chalmers-agbodza": {
        "country": "UK",
        "regulator": "FCA",
        "category": "trading",
        "date": "19/11/2026",
        "dateIso": "2026-11-19",
    },
    "kim-kardashian-ethereummax": {
        "country": "USA",
        "regulator": "SEC",
        "category": "trading",
        "date": "03/10/2022",
        "dateIso": "2022-10-03",
    },
    "tron-celebridades": {
        "country": "USA",
        "regulator": "SEC",
        "category": "trading",
        "date": "22/03/2023",
        "dateIso": "2023-03-22",
    },
    "kenneth-thom": {
        "country": "USA",
        "regulator": "DOJ",
        "category": "trading",
        "date": "11/08/2026",
        "dateIso": "2026-08-11",
    },
    "paul-pierce-ethereummax": {
        "country": "USA",
        "regulator": "SEC",
        "category": "trading",
        "date": "17/02/2023",
        "dateIso": "2023-02-17",
    },
    "zona-gemelos": {
        "country": "Spain",
        "regulator": "DGOJ",
        "category": "apostas",
        "date": "30/04/2026",
        "dateIso": "2026-04-30",
    },
    "my-forex-funds": {
        "country": "USA/Canada",
        "regulator": "CFTC",
        "category": "trading",
        "date": "11/07/2025",
        "dateIso": "2025-07-11",
    },
    "tyson-scholz": {
        "country": "Australia",
        "regulator": "ASIC",
        "category": "trading",
        "date": "22/02/2024",
        "dateIso": "2024-02-22",
    },
}


class TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []
        self.skip = 0

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag in ("style", "script", "svg"):
            self.skip += 1
        if tag in ("br", "p", "h1", "h2", "h3", "li", "div", "span"):
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        if tag in ("style", "script", "svg") and self.skip:
            self.skip -= 1
        if tag in ("p", "h1", "h2", "h3", "li", "div"):
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        if not self.skip:
            self.parts.append(data)

    def lines(self) -> list[str]:
        raw = html.unescape("".join(self.parts))
        out: list[str] = []
        drop = {"VF", "VEREDITO FINANCEIRO", "Swipe", "Desliza"}
        for line in raw.splitlines():
            line = re.sub(r"\s+", " ", line).strip()
            if not line or line in drop:
                continue
            if re.fullmatch(r"\d{2} / 06", line):
                continue
            if line.startswith("@vereditofinanceiro"):
                continue
            out.append(line)
        return out


def extract_html(path: Path) -> list[str]:
    parser = TextExtractor()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser.lines()


def extract_hero(path: Path) -> str:
    raw = path.read_text(encoding="utf-8")
    match = re.search(r'<div class="hero[^"]*">(.*?)</div>', raw, re.S)
    if not match:
        return ""
    text = re.sub(r"<[^>]+>", "", match.group(1))
    return re.sub(r"\s+", " ", html.unescape(text)).strip()


def seal_for(index: int) -> str:
    if index >= 8:
        return "green"
    if index >= 4:
        return "yellow"
    return "red"


def parse_index(caption: str) -> tuple[int, str]:
    match = re.search(
        r"Transparency Index:\s*(\d+)\s*/\s*10\s*[—-]\s*(.+)",
        caption,
    )
    if not match:
        raise ValueError("index not found")
    label = match.group(2).strip()
    label = re.split(r"\.\s+The index", label)[0].strip(" .")
    return int(match.group(1)), label


def parse_sources(caption: str) -> list[dict[str, str]]:
    match = re.search(r"Sources:\s*(.+)$", caption, re.S)
    if not match:
        return []
    sources = []
    for raw in match.group(1).splitlines():
        line = raw.strip()
        if not line.startswith("•"):
            continue
        line = line[1:].strip()
        url_match = re.search(r"(https?://\S+)", line)
        href = url_match.group(1).rstrip(").,") if url_match else None
        label = re.sub(r"\s*[—-]\s*https?://\S+", "", line).strip()
        item = {"label": label}
        if href:
            item["href"] = href
        sources.append(item)
    return sources


def caption_blocks(caption: str) -> list[dict[str, str]]:
    blocks: list[dict[str, str]] = []
    in_sources = False
    for raw in caption.splitlines():
        line = raw.strip()
        if not line:
            continue
        if line.startswith("Sources:"):
            in_sources = True
            continue
        if in_sources:
            continue
        kind = "li" if line.startswith("•") else "p"
        if kind == "li":
            line = line[1:].strip()
        blocks.append({"type": kind, "text": line})
    return blocks


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def write_ts(verdicts: list[dict]) -> None:
    lines = [
        'import type { Verdict } from "./verdicts";',
        "",
        "export const enVerdicts: Verdict[] = [",
    ]
    for verdict in verdicts:
        lines.append("  {")
        for key in (
            "slug",
            "folder",
            "title",
            "summary",
            "category",
            "indexLabel",
            "seal",
            "date",
            "dateIso",
            "coverBase",
            "originalLanguage",
            "country",
            "regulator",
        ):
            lines.append(f"    {key}: {ts_string(verdict[key])},")
        lines.append(f"    order: {verdict['order']},")
        lines.append(f"    index: {verdict['index']},")
        lines.append(f"    betting: {'true' if verdict['betting'] else 'false'},")
        lines.append("    body: [")
        for block in verdict["body"]:
            lines.append(
                f"      {{ type: {ts_string(block['type'])}, text: {ts_string(block['text'])} }},"
            )
        lines.append("    ],")
        lines.append("    slides: [")
        for slide in verdict["slides"]:
            lines.append("      [")
            for item in slide:
                lines.append(f"        {ts_string(item)},")
            lines.append("      ],")
        lines.append("    ],")
        lines.append("    sources: [")
        for source in verdict["sources"]:
            href = f", href: {ts_string(source['href'])}" if source.get("href") else ""
            lines.append(f"      {{ label: {ts_string(source['label'])}{href} }},")
        lines.append("    ],")
        lines.append("    sourcesFromSlides: false,")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    (ROOT / "src/data/verdicts-en.ts").write_text("\n".join(lines), encoding="utf-8")


def html_page(title: str, description: str, canonical: str, og_image: str) -> str:
    return f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="google-site-verification" content="Ta1B71aJOtVVsR9uo1Ea0maUKkhgrshVhzzoL034-y4" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />
    <meta name="description" content="{html.escape(description, quote=True)}" />
    <meta name="theme-color" content="#0F1115" />
    <link rel="canonical" href="{canonical}" />
    <link rel="alternate" hreflang="en" href="{canonical}" />
    <link rel="alternate" hreflang="x-default" href="{canonical}" />
    <meta property="og:locale" content="en_GB" />
    <meta property="og:url" content="{canonical}" />
    <meta property="og:title" content="{html.escape(title, quote=True)}" />
    <meta property="og:description" content="{html.escape(description, quote=True)}" />
    <meta property="og:image" content="{og_image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="{og_image}" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <title>{html.escape(title)}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/en/verdicts/main.tsx"></script>
    <script data-goatcounter="https://vereditofinanceiro.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
  </body>
</html>
"""


def collect() -> list[dict]:
    verdicts = []
    for folder in sorted(STORE.glob("carrossel-INT-*")):
        order = int(re.search(r"INT-(\d+)", folder.name).group(1))
        slug = re.sub(r"^carrossel-INT-\d+-", "", folder.name)
        meta = META[slug]
        caption = (folder / "en" / "legenda.txt").read_text(encoding="utf-8")
        slides = [extract_html(folder / "en" / f"slide-0{i}.html") for i in range(1, 7)]
        index, index_label = parse_index(caption)
        title = extract_hero(folder / "en" / "slide-01.html") or caption.split("\n")[0]
        summary = re.sub(r"\s*🔎\s*$", "", caption.strip().split("\n")[0]).strip()
        sources = parse_sources(caption)
        if not sources:
            raise SystemExit(f"no sources for {slug}")
        verdicts.append(
            {
                "slug": slug,
                "folder": folder.name,
                "order": order,
                "title": title,
                "summary": summary[:220],
                "category": meta["category"],
                "index": index,
                "indexLabel": index_label,
                "seal": seal_for(index),
                "date": meta["date"],
                "dateIso": meta["dateIso"],
                "betting": meta["category"] == "apostas",
                "coverBase": f"/vereditos/int/{slug}",
                "body": caption_blocks(caption),
                "slides": slides,
                "sources": sources,
                "originalLanguage": "English",
                "country": meta["country"],
                "regulator": meta["regulator"],
            }
        )
    return verdicts


def write_pages(verdicts: list[dict]) -> None:
    index = ROOT / "en/verdicts/index.html"
    index.write_text(
        html_page(
            "Verdicts · Veredito Financeiro",
            "International verdicts from Veredito Financeiro: factual analyses based on public regulator and court decisions, with a Transparency Index.",
            f"{SITE}/en/verdicts/",
            f"{SITE}/og.jpg",
        ),
        encoding="utf-8",
    )
    for verdict in verdicts:
        path = ROOT / f"en/verdicts/{verdict['slug']}/index.html"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(
            html_page(
                f"{verdict['title']} · Veredito Financeiro",
                verdict["summary"],
                f"{SITE}/en/verdicts/{verdict['slug']}/",
                f"{SITE}{verdict['coverBase']}/slide-01.jpg",
            ),
            encoding="utf-8",
        )

    sitemap = ROOT / "public/sitemap.xml"
    text = sitemap.read_text(encoding="utf-8")
    text = re.sub(
        r"\n  <url><loc>https://vereditofinanceiro.com/en/verdicts/[^<]*</loc></url>",
        "",
        text,
    )
    entries = [f"  <url><loc>{SITE}/en/verdicts/</loc></url>"]
    for verdict in verdicts:
        entries.append(
            f"  <url><loc>{SITE}/en/verdicts/{verdict['slug']}/</loc></url>"
        )
    text = text.replace("</urlset>", "\n".join(entries) + "\n</urlset>")
    sitemap.write_text(text, encoding="utf-8")


def main() -> None:
    verdicts = collect()
    write_ts(verdicts)
    write_pages(verdicts)
    print(f"EN {len(verdicts)}")
    for verdict in verdicts:
        print(
            f"{verdict['order']:02} {verdict['slug']:32} {verdict['index']}/10 "
            f"{verdict['country']:12} {verdict['regulator']:5} {verdict['category']} "
            f"sources={len(verdict['sources'])}"
        )


if __name__ == "__main__":
    main()
