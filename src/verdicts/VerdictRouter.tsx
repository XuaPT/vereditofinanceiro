import { casaLegalVerdicts } from "../data/casa-legal";
import type { Verdict, VerdictLocale } from "../data/verdicts";
import { CasaLegalMetodologiaPage } from "./CasaLegalMetodologiaPage";
import { VerdictDetailPage } from "./VerdictDetailPage";
import { VerdictIndexPage } from "./VerdictIndexPage";

let serverPath = "/";

export function setServerPath(path: string) {
  serverPath = path;
}

function currentSlug(locale: VerdictLocale): string | null {
  const raw =
    typeof window === "undefined" ? serverPath : window.location.pathname;
  const path = raw.replace(/\/+$/, "");
  if (locale === "pt") {
    const match = path.match(/^\/vereditos\/([^/]+)$/);
    return match?.[1] ?? null;
  }
  if (locale === "br") {
    const match = path.match(/^\/br\/vereditos\/([^/]+)$/);
    return match?.[1] ?? null;
  }
  const match = path.match(/^\/en\/verdicts\/([^/]+)$/);
  return match?.[1] ?? null;
}

export function VerdictRouter({
  locale,
  verdicts,
}: {
  locale: VerdictLocale;
  verdicts: Verdict[];
}) {
  const slug = currentSlug(locale);
  if (!slug) {
    return <VerdictIndexPage locale={locale} verdicts={verdicts} />;
  }
  if (locale === "pt" && slug === "casa-legal-metodologia") {
    return <CasaLegalMetodologiaPage />;
  }
  const pool = locale === "pt" ? [...verdicts, ...casaLegalVerdicts] : verdicts;
  const verdict = pool.find((item) => item.slug === slug);
  if (!verdict) {
    return <VerdictIndexPage locale={locale} verdicts={verdicts} />;
  }
  return <VerdictDetailPage locale={locale} verdict={verdict} />;
}
