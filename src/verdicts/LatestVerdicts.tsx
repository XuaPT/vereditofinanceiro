import { brVerdicts } from "../data/verdicts-br";
import { ptVerdicts } from "../data/verdicts-pt";
import type { Verdict, VerdictLocale } from "../data/verdicts";
import { verdictIndexPath } from "../data/verdicts";
import { copyFor } from "./copy";
import { EnVerdictsComingSoonCard } from "./EnVerdictsComingSoon";
import { VerdictCard } from "./VerdictCard";

function latestFor(locale: VerdictLocale): Verdict[] {
  if (locale === "br") {
    return [...brVerdicts].sort((a, b) => b.order - a.order).slice(0, 3);
  }
  return [...ptVerdicts].sort((a, b) => b.order - a.order).slice(0, 3);
}

export function LatestVerdicts({ locale }: { locale: VerdictLocale }) {
  if (locale === "en") {
    return <EnVerdictsComingSoonCard />;
  }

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
