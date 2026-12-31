import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { globSync } from "node:fs";

const root = resolve(import.meta.dirname, "..");
const { render } = await import(pathToFileURL(resolve(root, "dist-ssr/entry-server.js")).href);

const pages = globSync(
  [
    "index.html",
    "br/index.html",
    "en/index.html",
    "vereditos/**/index.html",
    "br/vereditos/**/index.html",
    "en/verdicts/**/index.html",
    "lista-srij/index.html",
    "privacidade/index.html",
    "termos/index.html",
    "guias/index.html",
    "guias/**/index.html",
    "ferramentas/index.html",
    "ferramentas/**/index.html",
    "*-e-legal/index.html",
  ],
  { cwd: resolve(root, "dist") },
);

for (const file of pages) {
  const url = file === "index.html" ? "/" : `/${file.replace(/index\.html$/, "")}`;
  const html = render(url);
  const target = resolve(root, "dist", file);
  const current = readFileSync(target, "utf8");
  if (!current.includes('<div id="root"></div>')) {
    throw new Error(`Missing empty root in ${file}`);
  }
  mkdirSync(dirname(target), { recursive: true });
  let next = current.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  const jsonLd = structuredData(url);
  if (jsonLd) {
    next = next.replace("</head>", `<script type="application/ld+json">${jsonLd}</script>\n  </head>`);
  }
  writeFileSync(target, next);
}

function structuredData(url) {
  if (url === "/") {
    return JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          name: "Veredito Financeiro",
          url: "https://vereditofinanceiro.com/",
        },
        {
          "@type": "WebSite",
          name: "Veredito Financeiro",
          url: "https://vereditofinanceiro.com/",
          inLanguage: "pt-PT",
        },
      ],
    });
  }
  return null;
}

console.log(`prerendered ${pages.length} pages`);
