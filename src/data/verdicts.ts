export type VerdictLocale = "pt" | "br" | "en";
export type VerdictCategory = "apostas" | "trading";
export type VerdictSeal = "green" | "yellow" | "red";
export type VerdictCountry = "Portugal" | "Brasil" | "Brazil";

export type VerdictBlock = {
  type: "p" | "li";
  text: string;
};

export type VerdictSource = {
  label: string;
  href?: string;
};

export type Verdict = {
  slug: string;
  folder: string;
  order: number;
  title: string;
  summary: string;
  category: VerdictCategory;
  index: number;
  indexLabel: string;
  seal: VerdictSeal;
  date: string;
  dateIso: string;
  betting: boolean;
  coverBase: string;
  body: VerdictBlock[];
  slides: string[][];
  sources: VerdictSource[];
  sourcesFromSlides: boolean;
  originalLanguage: string;
  country: VerdictCountry;
};

export function sealFor(index: number): VerdictSeal {
  if (index >= 8) {
    return "green";
  }
  if (index >= 4) {
    return "yellow";
  }
  return "red";
}

export function verdictPath(locale: VerdictLocale, verdict: Verdict): string {
  if (locale === "pt") {
    return `/vereditos/${verdict.slug}/`;
  }
  if (locale === "br") {
    return `/br/vereditos/${verdict.slug}/`;
  }
  const prefix = verdict.country === "Brasil" || verdict.country === "Brazil" ? "br" : "pt";
  const slug = verdict.slug.replace(/^(pt|br)-/, "");
  return `/en/verdicts/${prefix}-${slug}/`;
}

export function verdictIndexPath(locale: VerdictLocale): string {
  if (locale === "br") {
    return "/br/vereditos/";
  }
  if (locale === "en") {
    return "/en/verdicts/";
  }
  return "/vereditos/";
}

export function coverSrc(verdict: Verdict, slide = 1, ext: "webp" | "jpg" = "webp"): string {
  const n = String(slide).padStart(2, "0");
  return `${verdict.coverBase}/slide-${n}.${ext}`;
}
