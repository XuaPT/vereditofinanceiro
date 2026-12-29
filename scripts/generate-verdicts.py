#!/usr/bin/env python3
"""Generate verdict data, HTML entry points and sitemap from the Agent Store."""

from __future__ import annotations

import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path

STORE = Path("/cursor/stores/store-4fc505b1-8b90-4763-be68-a458df585392/vereditos-site")
ROOT = Path("/agent/repos/vereditofinanceiro")
SITE = "https://vereditofinanceiro.com"

REGULATORS = [
    (re.compile(r"\bSRIJ\b", re.I), "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas"),
    (re.compile(r"\bCMVM\b", re.I), "https://www.cmvm.pt"),
    (re.compile(r"\bESMA\b", re.I), "https://www.esma.europa.eu"),
    (re.compile(r"\bSPA/?MF\b|\bSPA\b", re.I), "https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas"),
    (re.compile(r"\bCVM\b|cvm\.gov\.br", re.I), "https://www.gov.br/cvm/pt-br"),
    (re.compile(r"Banco Central|\bBCB\b|bcb\.gov\.br", re.I), "https://www.bcb.gov.br"),
]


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
        drop = {"VF", "VEREDITO FINANCEIRO", "VEREDITO FINANCEIRO BRASIL", "Desliza", "Deslize", "Swipe"}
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


def extract_h1(path: Path) -> str:
    raw = path.read_text(encoding="utf-8")
    match = re.search(r"<h1\b[^>]*>(.*?)</h1>", raw, re.S | re.I)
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


def parse_index(caption: str, slides_text: str) -> tuple[int, str]:
    blob = caption + "\n" + slides_text
    match = re.search(
        r"(?:Índice de Transparência|Selo Veredito):\s*(\d+)\s*/\s*10\s*[—-]\s*(.+)",
        blob,
    )
    if match:
        label = match.group(2).strip()
        label = re.split(r"\.\s+(?:Análise|O índice|Verificação|Não é)", label)[0].strip(" .")
        return int(match.group(1)), label
    match = re.search(r"(\d+)\s*/\s*10 no Índice de Transparência", blob)
    if match:
        return int(match.group(1)), "Muitos sinais de alerta"
    match = re.search(r"ÍNDICE DE TRANSPARÊNCIA.*?(\d+)\s*/\s*10", blob, re.S)
    if match:
        return int(match.group(1)), ""
    raise ValueError("index not found")


def parse_sources_line(caption: str) -> str:
    match = re.search(
        r"Fontes?:\s*(.+?)(?:\n\n|\n\+18|\nJá |\nQual |\nComenta |\nGuarda |\nNota factual:|\n#|$)",
        caption,
        re.S,
    )
    if not match:
        return ""
    return re.sub(r"\s+", " ", match.group(1)).strip()


def split_sources(line: str) -> list[str]:
    if not line:
        return []
    # Keep the caption's Fontes sentence intact so names, dates and notes stay faithful.
    return [line.rstrip()]


def regulator_href(label: str) -> str | None:
    for pattern, href in REGULATORS:
        if pattern.search(label):
            return href
    return None


def caption_blocks(caption: str) -> list[dict[str, str]]:
    blocks: list[dict[str, str]] = []
    for raw in caption.splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("Qual o próximo") or line.startswith("Comenta o nome") or line.startswith("Já viste"):
            continue
        if line.startswith("Já fizeste") or line.startswith("Guarda este") or line.startswith("Salve este"):
            continue
        kind = "p"
        if line.startswith("•") or line.startswith("✓") or re.match(r"^\d+\.", line) or re.match(r"^[1-4]️⃣", line):
            kind = "li"
            line = re.sub(r"^[•✓]\s*", "", line)
        blocks.append({"type": kind, "text": line})
    return blocks


def title_from_slide(h1: str, caption: str) -> str:
    if h1:
        return h1
    first = caption.strip().split("\n")[0]
    first = re.sub(r"\s*🔎\s*$", "", first).strip()
    if "? " in first:
        return first.split("? ", 1)[0] + "?"
    if first.endswith("."):
        return first[:-1]
    return first


def summary_from_caption(caption: str) -> str:
    first = caption.strip().split("\n")[0]
    first = re.sub(r"\s*🔎\s*$", "", first).strip()
    return first[:220]


def category_for(folder: str, slide1: list[str]) -> str:
    blob = " ".join(slide1).upper() + " " + folder.upper()
    if any(key in blob for key in ("FOREX", "TRADING", "CMVM", "PROP", "SEGURANÇA")):
        if "APOSTA" not in blob and "CASINO" not in blob and "SRIJ" not in blob:
            return "trading"
    if any(key in folder for key in ("forex", "prop-firms", "cmvm")):
        return "trading"
    return "apostas"


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def write_ts(path: Path, export_name: str, verdicts: list[dict]) -> None:
    lines = [
        'import type { Verdict } from "./verdicts";',
        "",
        f"export const {export_name}: Verdict[] = [",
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
        ):
            if key in verdict and verdict[key] is not None:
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
        lines.append(f"    sourcesFromSlides: {'true' if verdict['sourcesFromSlides'] else 'false'},")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def html_page(
    *,
    lang: str,
    title: str,
    description: str,
    canonical: str,
    og_image: str,
    script: str,
    hreflang: dict[str, str],
    locale_meta: str | None,
) -> str:
    alts = "\n".join(
        f'    <link rel="alternate" hreflang="{key}" href="{href}" />'
        for key, href in hreflang.items()
    )
    og_locale = f'    <meta property="og:locale" content="{locale_meta}" />\n' if locale_meta else ""
    return f"""<!doctype html>
<html lang="{lang}">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta
      name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover"
    />
    <meta name="description" content="{html.escape(description, quote=True)}" />
    <meta name="theme-color" content="#0F1115" />
    <link rel="canonical" href="{canonical}" />
{alts}
{og_locale}    <meta property="og:url" content="{canonical}" />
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
    <script type="module" src="{script}"></script>
  </body>
</html>
"""


def collect(locale: str) -> list[dict]:
    base = STORE / locale
    dirs = sorted(
        p for p in base.iterdir() if p.is_dir() and p.name.startswith("carrossel-")
    )
    verdicts = []
    for folder in dirs:
        caption = (folder / "legenda.txt").read_text(encoding="utf-8")
        slides = [extract_html(folder / f"slide-0{i}.html") for i in range(1, 7)]
        h1 = extract_h1(folder / "slide-01.html")
        slides_text = "\n".join(line for slide in slides for line in slide)
        index, index_label = parse_index(caption, slides_text)
        if locale == "pt":
            order = int(re.search(r"carrossel-(\d+)", folder.name).group(1))
            slug = re.sub(r"^carrossel-\d+-", "", folder.name)
            cover = f"/vereditos/pt/{slug}"
            country = "Portugal"
            original = "Português (Portugal)"
        else:
            order = int(re.search(r"carrossel-br-(\d+)", folder.name).group(1))
            slug = re.sub(r"^carrossel-br-\d+-", "", folder.name)
            cover = f"/vereditos/br/{slug}"
            country = "Brasil"
            original = "Português (Brasil)"
        sources_line = parse_sources_line(caption)
        source_labels = split_sources(sources_line)
        sources_from_slides = False
        if not source_labels:
            sources_from_slides = True
            named = []
            for line in slides_text.splitlines():
                if re.search(r"\.(com|pt|br)|SRIJ|CMVM|ESMA|CVM|SPA", line):
                    named.append(line)
            source_labels = named[:12] or ["Fontes citadas nos slides"]
        sources = []
        for label in source_labels:
            item = {"label": label}
            href = regulator_href(label)
            if href:
                item["href"] = href
            sources.append(item)
        category = category_for(folder.name, slides[0])
        betting = category == "apostas"
        verdicts.append(
            {
                "slug": slug,
                "folder": folder.name,
                "order": order,
                "title": title_from_slide(h1, caption),
                "summary": summary_from_caption(caption),
                "category": category,
                "index": index,
                "indexLabel": index_label,
                "seal": seal_for(index),
                "date": "28/12/2026",
                "dateIso": "2026-12-28",
                "betting": betting,
                "coverBase": cover,
                "body": caption_blocks(caption),
                "slides": slides,
                "sources": sources,
                "sourcesFromSlides": sources_from_slides,
                "originalLanguage": original,
                "country": country,
                "caption": caption,
            }
        )
    return verdicts


def write_html(pt: list[dict], br: list[dict]) -> list[str]:
    urls: list[str] = []

    def write(path: Path, content: str) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    # PT index
    write(
        ROOT / "vereditos/index.html",
        html_page(
            lang="pt-PT",
            title="Vereditos · Veredito Financeiro",
            description="Vereditos públicos do Veredito Financeiro: análises factuais de plataformas, ofertas e casos, com Índice de Transparência.",
            canonical=f"{SITE}/vereditos/",
            og_image=f"{SITE}/og.jpg",
            script="/src/vereditos/main.tsx",
            hreflang={
                "pt-PT": f"{SITE}/vereditos/",
                "pt-BR": f"{SITE}/br/vereditos/",
                "en": f"{SITE}/en/verdicts/",
                "x-default": f"{SITE}/vereditos/",
            },
            locale_meta="pt_PT",
        ),
    )
    urls.append(f"{SITE}/vereditos/")

    for verdict in pt:
        slug = verdict["slug"]
        write(
            ROOT / f"vereditos/{slug}/index.html",
            html_page(
                lang="pt-PT",
                title=f"{verdict['title']} · Veredito Financeiro",
                description=verdict["summary"],
                canonical=f"{SITE}/vereditos/{slug}/",
                og_image=f"{SITE}{verdict['coverBase']}/slide-01.jpg",
                script="/src/vereditos/main.tsx",
                hreflang={
                    "pt-PT": f"{SITE}/vereditos/{slug}/",
                    "en": f"{SITE}/en/verdicts/pt-{slug}/",
                    "x-default": f"{SITE}/vereditos/{slug}/",
                },
                locale_meta="pt_PT",
            ),
        )
        urls.append(f"{SITE}/vereditos/{slug}/")

    write(
        ROOT / "br/vereditos/index.html",
        html_page(
            lang="pt-BR",
            title="Vereditos · Veredito Financeiro Brasil",
            description="Vereditos públicos do Veredito Financeiro Brasil: análises factuais de casos e do marco legal das apostas, com Índice de Transparência.",
            canonical=f"{SITE}/br/vereditos/",
            og_image=f"{SITE}/og.jpg",
            script="/src/br/vereditos/main.tsx",
            hreflang={
                "pt-BR": f"{SITE}/br/vereditos/",
                "pt-PT": f"{SITE}/vereditos/",
                "en": f"{SITE}/en/verdicts/",
                "x-default": f"{SITE}/vereditos/",
            },
            locale_meta="pt_BR",
        ),
    )
    urls.append(f"{SITE}/br/vereditos/")

    for verdict in br:
        slug = verdict["slug"]
        write(
            ROOT / f"br/vereditos/{slug}/index.html",
            html_page(
                lang="pt-BR",
                title=f"{verdict['title']} · Veredito Financeiro Brasil",
                description=verdict["summary"],
                canonical=f"{SITE}/br/vereditos/{slug}/",
                og_image=f"{SITE}{verdict['coverBase']}/slide-01.jpg",
                script="/src/br/vereditos/main.tsx",
                hreflang={
                    "pt-BR": f"{SITE}/br/vereditos/{slug}/",
                    "en": f"{SITE}/en/verdicts/br-{slug}/",
                    "x-default": f"{SITE}/br/vereditos/{slug}/",
                },
                locale_meta="pt_BR",
            ),
        )
        urls.append(f"{SITE}/br/vereditos/{slug}/")

    write(
        ROOT / "en/verdicts/index.html",
        html_page(
            lang="en",
            title="Verdicts · Veredito Financeiro",
            description="Public verdicts from Veredito Financeiro: factual analyses grouped by Portugal and Brazil, with a Transparency Index.",
            canonical=f"{SITE}/en/verdicts/",
            og_image=f"{SITE}/og.jpg",
            script="/src/en/verdicts/main.tsx",
            hreflang={
                "en": f"{SITE}/en/verdicts/",
                "pt-PT": f"{SITE}/vereditos/",
                "pt-BR": f"{SITE}/br/vereditos/",
                "x-default": f"{SITE}/vereditos/",
            },
            locale_meta="en_GB",
        ),
    )
    urls.append(f"{SITE}/en/verdicts/")

    for verdict in pt:
        slug = f"pt-{verdict['slug']}"
        write(
            ROOT / f"en/verdicts/{slug}/index.html",
            html_page(
                lang="en",
                title=f"{verdict['title']} · Veredito Financeiro",
                description=verdict["summary"],
                canonical=f"{SITE}/en/verdicts/{slug}/",
                og_image=f"{SITE}{verdict['coverBase']}/slide-01.jpg",
                script="/src/en/verdicts/main.tsx",
                hreflang={
                    "en": f"{SITE}/en/verdicts/{slug}/",
                    "pt-PT": f"{SITE}/vereditos/{verdict['slug']}/",
                    "x-default": f"{SITE}/vereditos/{verdict['slug']}/",
                },
                locale_meta="en_GB",
            ),
        )
        urls.append(f"{SITE}/en/verdicts/{slug}/")

    for verdict in br:
        slug = f"br-{verdict['slug']}"
        write(
            ROOT / f"en/verdicts/{slug}/index.html",
            html_page(
                lang="en",
                title=f"{verdict['title']} · Veredito Financeiro",
                description=verdict["summary"],
                canonical=f"{SITE}/en/verdicts/{slug}/",
                og_image=f"{SITE}{verdict['coverBase']}/slide-01.jpg",
                script="/src/en/verdicts/main.tsx",
                hreflang={
                    "en": f"{SITE}/en/verdicts/{slug}/",
                    "pt-BR": f"{SITE}/br/vereditos/{verdict['slug']}/",
                    "x-default": f"{SITE}/br/vereditos/{verdict['slug']}/",
                },
                locale_meta="en_GB",
            ),
        )
        urls.append(f"{SITE}/en/verdicts/{slug}/")

    sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        f"  <url><loc>{SITE}/</loc></url>",
        f"  <url><loc>{SITE}/br/</loc></url>",
        f"  <url><loc>{SITE}/en/</loc></url>",
    ]
    for url in urls:
        sitemap.append(f"  <url><loc>{url}</loc></url>")
    sitemap.append("</urlset>")
    sitemap.append("")
    (ROOT / "public/sitemap.xml").write_text("\n".join(sitemap), encoding="utf-8")
    return urls


def main() -> None:
    pt = collect("pt")
    br = collect("br")
    (ROOT / "src/data").mkdir(parents=True, exist_ok=True)
    write_ts(ROOT / "src/data/verdicts-pt.ts", "ptVerdicts", pt)
    write_ts(ROOT / "src/data/verdicts-br.ts", "brVerdicts", br)
    write_html(pt, br)
    report = {
        "pt": [{"slug": v["slug"], "index": v["index"], "title": v["title"], "category": v["category"], "sources": [s["label"] for s in v["sources"]]} for v in pt],
        "br": [{"slug": v["slug"], "index": v["index"], "title": v["title"], "category": v["category"], "sources": [s["label"] for s in v["sources"]]} for v in br],
    }
    Path("/tmp/vereditos-extract/generated-report.json").write_text(
        json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"PT {len(pt)} BR {len(br)}")
    for group in (pt, br):
        for v in group:
            print(f"{v['order']:02} {v['slug']:32} {v['index']:2}/10 {v['seal']:6} {v['category']:8} sources={len(v['sources'])} fromSlides={v['sourcesFromSlides']}")


if __name__ == "__main__":
    main()
