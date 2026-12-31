#!/usr/bin/env python3
"""Generate Casa legal à lupa data, HTML pages and sitemap entries."""

from __future__ import annotations

import html
import json
import re
from html.parser import HTMLParser
from pathlib import Path

STORE = Path("/cursor/stores/store-4fc505b1-8b90-4763-be68-a458df585392/vereditos-site/pt-casa-legal")
ROOT = Path("/agent/repos/vereditofinanceiro")
SITE = "https://vereditofinanceiro.com"

META = {
    "como-saber-casa-legal": {
        "order": 18,
        "index": 10,
        "indexLabel": "Verde",
        "hideIndex": True,
        "officialUrl": "",
    },
    "betclic-lupa": {
        "order": 19,
        "index": 9,
        "indexLabel": "Verde",
        "hideIndex": False,
        "officialUrl": "https://www.betclic.pt/",
        "criteria": [
            {"name": "Licença SRIJ", "score": "2", "max": "2"},
            {"name": "Levantamentos", "score": "1,5", "max": "2", "note": "mínimo não publicado"},
            {"name": "Bónus", "score": "1,5", "max": "1,5"},
            {"name": "Jogo responsável", "score": "1,5", "max": "1,5"},
            {"name": "Reclamações públicas", "score": "1,75", "max": "2"},
            {"name": "Empresa", "score": "1", "max": "1"},
        ],
    },
    "placard-lupa": {
        "order": 20,
        "index": 10,
        "indexLabel": "Verde",
        "hideIndex": False,
        "officialUrl": "https://www.placard.pt/",
        "criteria": [
            {"name": "Licença SRIJ", "score": "2", "max": "2"},
            {"name": "Levantamentos", "score": "2", "max": "2"},
            {"name": "Bónus", "score": "1,5", "max": "1,5"},
            {"name": "Jogo responsável", "score": "1,5", "max": "1,5"},
            {"name": "Reclamações públicas", "score": "1,6", "max": "2"},
            {"name": "Empresa", "score": "1", "max": "1"},
        ],
    },
    "betano-lupa": {
        "order": 21,
        "index": 10,
        "indexLabel": "Verde",
        "hideIndex": False,
        "officialUrl": "https://www.betano.pt/",
        "criteria": [
            {"name": "Licença SRIJ", "score": "2", "max": "2"},
            {"name": "Levantamentos", "score": "1,5", "max": "2", "note": "mínimo não acessível publicamente"},
            {"name": "Bónus", "score": "1,5", "max": "1,5"},
            {"name": "Jogo responsável", "score": "1,5", "max": "1,5"},
            {"name": "Reclamações públicas", "score": "2", "max": "2"},
            {"name": "Empresa", "score": "1", "max": "1"},
        ],
    },
}

# Official domains taken from each folder's fontes.md. Moosh has no Site oficial button.
OFFICIAL = {
    "888-lupa": "https://www.888.pt/",
    "bacanaplay-lupa": "https://www.bacanaplay.pt/",
    "bwin-lupa": "https://www.bwin.pt/",
    "casino-portugal-lupa": "https://www.casinoportugal.pt/",
    "casino-solverde-lupa": "https://www.solverde.pt/",
    "esconline-lupa": "https://www.estorilsolcasinos.pt/",
    "goldenpark-lupa": "https://www.goldenpark.pt/",
    "lebull-lupa": "https://www.lebull.pt/",
    "luckia-lupa": "https://www.luckia.pt/",
    "moosh-lupa": "",
    "nossa-aposta-lupa": "https://www.nossaaposta.pt/",
    "pokerstars-lupa": "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas/",
    "retabet-lupa": "https://www.retabet.pt/",
    "versus-lupa": "https://www.versusbet.pt/",
    "vincino-lupa": "https://www.vincino.pt/",
    "yobingo-lupa": "https://www.yobingo.pt/",
}

LIST_NAMES = {
    "como-saber-casa-legal": "Guia",
    "betclic-lupa": "Betclic",
    "placard-lupa": "Placard.pt",
    "betano-lupa": "Betano",
    "888-lupa": "888",
    "bacanaplay-lupa": "Bacanaplay",
    "bwin-lupa": "bwin",
    "casino-portugal-lupa": "Casino Portugal",
    "casino-solverde-lupa": "Casino Solverde",
    "esconline-lupa": "ESCOnline",
    "goldenpark-lupa": "GoldenPark",
    "lebull-lupa": "Lebull",
    "luckia-lupa": "Luckia",
    "moosh-lupa": "Moosh",
    "nossa-aposta-lupa": "Nossa Aposta",
    "pokerstars-lupa": "PokerStars",
    "retabet-lupa": "Retabet",
    "versus-lupa": "Versus",
    "vincino-lupa": "Vincino",
    "yobingo-lupa": "YOBINGO",
}

NOTICES = {
    "moosh-lupa": "Segundo a lista do SRIJ, “A exploração da atividade está temporariamente suspensa a pedido da entidade exploradora.” As duas licenças estão assinaladas como suspensas.",
    "luckia-lupa": "Segundo a lista do SRIJ, a exploração das apostas desportivas à cota está “temporariamente suspensa a pedido da entidade exploradora”. A licença de casino (n.º 015) continua ativa.",
    "nossa-aposta-lupa": "Segundo a lista do SRIJ, a exploração das apostas desportivas à cota está “temporariamente suspensa a pedido da entidade exploradora”. A licença de casino (n.º 011) continua ativa.",
    "lebull-lupa": "Transparência: o Veredito Financeiro inscreveu-se no programa de afiliados da Lebull. O índice segue os mesmos critérios públicos de todas as casas.",
}

CRITERION_NAMES = {
    "Licença": "Licença SRIJ",
    "Levantamentos": "Levantamentos",
    "Bónus": "Bónus",
    "Jogo responsável": "Jogo responsável",
    "Reclamações": "Reclamações públicas",
    "Empresa": "Empresa",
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
        drop = {"VF", "VEREDITO FINANCEIRO", "Desliza", "Swipe"}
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


def extract_title(path: Path, caption: str) -> str:
    raw = path.read_text(encoding="utf-8")
    for pattern in (r"<h1\b[^>]*>(.*?)</h1>", r'<div class="hero[^"]*">(.*?)</div>'):
        match = re.search(pattern, raw, re.S | re.I)
        if match:
            text = re.sub(r"<[^>]+>", "", match.group(1))
            return re.sub(r"\s+", " ", html.unescape(text)).strip()
    first = caption.strip().split("\n")[0]
    return re.sub(r"\s*[✅🔎]\s*$", "", first).strip()


def caption_blocks(caption: str) -> list[dict[str, str]]:
    blocks: list[dict[str, str]] = []
    for raw in caption.splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if line.startswith("Guarda este") or line.startswith("Que operador"):
            continue
        kind = "p"
        if line.startswith("•") or re.match(r"^\d+\.", line):
            kind = "li"
            line = re.sub(r"^[•]\s*", "", line)
            line = re.sub(r"^\d+\.\s*", "", line)
        blocks.append({"type": kind, "text": line})
    return blocks


def parse_sources(fontes: str) -> list[dict[str, str]]:
    sources: list[dict[str, str]] = []
    for raw in fontes.splitlines():
        line = raw.strip()
        match = re.match(r"- (.+):\s+(https?://\S+)", line)
        if not match:
            continue
        href = match.group(2).rstrip(".,").replace(
            "http://www.srij.turismodeportugal.pt",
            "https://www.srij.turismodeportugal.pt",
        )
        sources.append({"label": match.group(1).strip(), "href": href})
    return sources


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def write_ts(verdicts: list[dict]) -> None:
    lines = [
        'import type { Verdict } from "./verdicts";',
        "",
        "/**",
        " * Casa legal à lupa — Portugal.",
        " * Para trocar o botão «Site oficial» por um link de afiliado, altere só officialUrl.",
        " * Se officialUrl passar a ser de afiliado, a página deve identificá-lo.",
        " */",
        "export const casaLegalVerdicts: Verdict[] = [",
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
            "series",
            "officialUrl",
            "officialLabel",
            "listName",
            "notice",
        ):
            if key in verdict and verdict[key]:
                lines.append(f"    {key}: {ts_string(verdict[key])},")
        lines.append(f"    order: {verdict['order']},")
        lines.append(f"    index: {verdict['index']},")
        lines.append(f"    betting: true,")
        lines.append(f"    hideIndex: {'true' if verdict['hideIndex'] else 'false'},")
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
            lines.append(
                f"      {{ label: {ts_string(source['label'])}, href: {ts_string(source['href'])} }},"
            )
        lines.append("    ],")
        lines.append("    sourcesFromSlides: false,")
        if verdict.get("criteria"):
            lines.append("    criteria: [")
            for row in verdict["criteria"]:
                note = f", note: {ts_string(row['note'])}" if row.get("note") else ""
                lines.append(
                    "      { "
                    f"name: {ts_string(row['name'])}, score: {ts_string(row['score'])}, max: {ts_string(row['max'])}{note}"
                    " },"
                )
            lines.append("    ],")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    (ROOT / "src/data/casa-legal.ts").write_text("\n".join(lines), encoding="utf-8")


def html_page(title: str, description: str, canonical: str, og_image: str) -> str:
    return f"""<!doctype html>
<html lang="pt-PT">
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
    <link rel="alternate" hreflang="pt-PT" href="{canonical}" />
    <link rel="alternate" hreflang="x-default" href="{canonical}" />
    <meta property="og:locale" content="pt_PT" />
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
    <script type="module" src="/src/vereditos/main.tsx"></script>
    <script data-goatcounter="https://vereditofinanceiro.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
  </body>
</html>
"""


def parse_score(fontes: str) -> tuple[int, str, list[dict[str, str]]]:
    match = re.search(r"^## Pontuação\n(.+)$", fontes, re.M)
    if not match:
        raise SystemExit("missing Pontuação")
    line = match.group(1)
    index_match = re.search(r"\*\*(\d+)/10,\s*(verde|amarelo|vermelho)\*\*", line)
    if not index_match:
        raise SystemExit(f"missing index in: {line}")
    criteria: list[dict[str, str]] = []
    for name, score, maximum, note in re.findall(
        r"(Licença|Levantamentos|Bónus|Jogo responsável|Reclamações|Empresa)\s+([\d,]+)/([\d,]+)(?:\s+\(([^)]+)\))?",
        line,
    ):
        row = {"name": CRITERION_NAMES[name], "score": score, "max": maximum}
        if note:
            row["note"] = note
        criteria.append(row)
    if len(criteria) != 6:
        raise SystemExit(f"expected 6 criteria, got {len(criteria)}: {line}")
    label = {"verde": "Verde", "amarelo": "Amarelo", "vermelho": "Vermelho"}[index_match.group(2)]
    return int(index_match.group(1)), label, criteria


def collect() -> list[dict]:
    verdicts = []
    for folder in sorted(STORE.glob("carrossel-*")):
        slug = re.sub(r"^carrossel-\d+-", "", folder.name)
        order = int(re.search(r"carrossel-(\d+)-", folder.name).group(1))
        caption = (folder / "legenda.txt").read_text(encoding="utf-8")
        fontes = (folder / "fontes.md").read_text(encoding="utf-8")
        slides = [extract_html(folder / f"slide-0{i}.html") for i in range(1, 7)]
        title = extract_title(folder / "slide-01.html", caption)
        summary = re.sub(r"\s*[✅🔎]\s*$", "", caption.strip().split("\n")[0]).strip()
        if slug in META:
            meta = META[slug]
            index = meta["index"]
            index_label = meta["indexLabel"]
            hide_index = meta["hideIndex"]
            official = meta["officialUrl"]
            criteria = meta.get("criteria")
            seal = "green"
        else:
            index, index_label, criteria = parse_score(fontes)
            hide_index = False
            official = OFFICIAL[slug]
            seal = "yellow" if index_label == "Amarelo" else "green" if index_label == "Verde" else "red"
        item = {
            "slug": slug,
            "folder": folder.name,
            "order": order,
            "title": title,
            "summary": summary[:220],
            "category": "apostas",
            "index": index,
            "indexLabel": index_label,
            "seal": seal,
            "date": "29/12/2026",
            "dateIso": "2026-12-29",
            "coverBase": f"/vereditos/pt/{slug}",
            "body": caption_blocks(caption),
            "slides": slides,
            "sources": parse_sources(fontes),
            "originalLanguage": "Português (Portugal)",
            "country": "Portugal",
            "regulator": "SRIJ",
            "series": "casa-legal",
            "officialUrl": official,
            "hideIndex": hide_index,
            "listName": LIST_NAMES[slug],
        }
        if criteria:
            item["criteria"] = criteria
        if slug in NOTICES:
            item["notice"] = NOTICES[slug]
        if slug == "pokerstars-lupa":
            item["officialLabel"] = "Ver licença no SRIJ"
        if official and official.rstrip("/") not in fontes and official.replace("https://www.", "") not in fontes:
            # Domain must appear in fontes.md.
            host = official.split("/")[2]
            if host not in fontes and host.removeprefix("www.") not in fontes:
                raise SystemExit(f"official domain {host} not in fontes for {slug}")
        if not item["sources"]:
            raise SystemExit(f"no sources for {slug}")
        verdicts.append(item)
    verdicts.sort(key=lambda item: (0 if item["hideIndex"] else 1, item["listName"].casefold()))
    return verdicts


def write_pages(verdicts: list[dict]) -> None:
    for verdict in verdicts:
        path = ROOT / f"vereditos/{verdict['slug']}/index.html"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(
            html_page(
                f"{verdict['title']} · Veredito Financeiro",
                verdict["summary"],
                f"{SITE}/vereditos/{verdict['slug']}/",
                f"{SITE}{verdict['coverBase']}/slide-01.jpg",
            ),
            encoding="utf-8",
        )
    method = ROOT / "vereditos/casa-legal-metodologia/index.html"
    method.parent.mkdir(parents=True, exist_ok=True)
    method.write_text(
        html_page(
            "Metodologia · Casa legal à lupa · Veredito Financeiro",
            "Critérios públicos e pesos do Índice de Transparência da série Casa legal à lupa.",
            f"{SITE}/vereditos/casa-legal-metodologia/",
            f"{SITE}/og.jpg",
        ),
        encoding="utf-8",
    )

    sitemap = ROOT / "public/sitemap.xml"
    text = sitemap.read_text(encoding="utf-8")
    extra = [
        f"  <url><loc>{SITE}/vereditos/casa-legal-metodologia/</loc></url>",
    ]
    for verdict in verdicts:
        extra.append(f"  <url><loc>{SITE}/vereditos/{verdict['slug']}/</loc></url>")
    missing = [line for line in extra if line not in text]
    if missing:
        text = text.replace(
            "  <url><loc>https://vereditofinanceiro.com/br/vereditos/</loc></url>",
            "\n".join(missing) + "\n  <url><loc>https://vereditofinanceiro.com/br/vereditos/</loc></url>",
        )
        sitemap.write_text(text, encoding="utf-8")


def main() -> None:
    verdicts = collect()
    write_ts(verdicts)
    write_pages(verdicts)
    print(f"casa legal {len(verdicts)}")
    for verdict in verdicts:
        print(verdict["slug"], verdict["index"], "sources", len(verdict["sources"]), "hide", verdict["hideIndex"])


if __name__ == "__main__":
    main()
