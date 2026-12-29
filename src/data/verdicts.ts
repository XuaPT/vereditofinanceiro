export type VerdictLocale = "pt" | "br" | "en";
export type VerdictCategory = "apostas" | "trading";
export type VerdictSeal = "green" | "yellow" | "red";
export type VerdictCountry =
  | "Portugal"
  | "Brasil"
  | "Brazil"
  | "UK"
  | "USA"
  | "Spain"
  | "Australia"
  | "USA/Canada";

export type VerdictBlock = {
  type: "p" | "li";
  text: string;
};

export type VerdictSource = {
  label: string;
  href?: string;
};

export type VerdictCriterion = {
  name: string;
  score: string;
  max: string;
  note?: string;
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
  regulator?: string;
  series?: "casa-legal";
  /** Official site today. Swap this single field later if an affiliate URL is approved. */
  officialUrl?: string;
  officialLabel?: string;
  hideIndex?: boolean;
  criteria?: VerdictCriterion[];
  /** Display name used to sort the Casa legal list. */
  listName?: string;
  /** Factual status note shown on the operator page, taken from the slides. */
  notice?: string;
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
  return `/en/verdicts/${verdict.slug}/`;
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
