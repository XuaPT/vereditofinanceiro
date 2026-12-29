import { brVerdicts } from "../data/verdicts-br";
import { casaLegalVerdicts } from "../data/casa-legal";
import { enVerdicts } from "../data/verdicts-en";
import type { Verdict, VerdictLocale } from "../data/verdicts";
import { verdictIndexPath } from "../data/verdicts";
import { copyFor } from "./copy";
import { VerdictCard } from "./VerdictCard";

function latestFor(locale: VerdictLocale): Verdict[] {
  if (locale === "pt") {
    const guide = casaLegalVerdicts.find((item) => item.hideIndex);
    const operators = casaLegalVerdicts
      .filter((item) => !item.hideIndex)
      .sort((a, b) => (a.listName || a.title).localeCompare(b.listName || b.title, "pt"));
    return [guide, ...operators].filter((item): item is Verdict => Boolean(item)).slice(0, 3);
  }
  const source = locale === "br" ? brVerdicts : enVerdicts;
  return [...source]
    .sort((a, b) => b.dateIso.localeCompare(a.dateIso) || b.order - a.order)
    .slice(0, 3);
}

export function LatestVerdicts({ locale }: { locale: VerdictLocale }) {
  const copy = copyFor(locale);
  const items = latestFor(locale);

  return (
    <section className="latest-verdicts" aria-labelledby="latest-verdicts-title">
      <div className="latest-verdicts-head">
        <div>
          <p className="notice-kicker">{copy.nav}</p>
          <h2 id="latest-verdicts-title">{copy.latest}</h2>
          <p>{copy.latestLead}</p>
        </div>
        <a className="locale-card-cta" href={verdictIndexPath(locale)}>
          {copy.all} →
        </a>
      </div>
      <div className="verdict-grid verdict-grid-home">
        {items.map((verdict) => (
          <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
        ))}
      </div>
      <a className="cta latest-verdicts-cta" href={verdictIndexPath(locale)}>
        {copy.all}
      </a>
    </section>
  );
}
