import type { Verdict, VerdictLocale } from "../data/verdicts";
import { copyFor } from "./copy";
import { VerdictCard } from "./VerdictCard";
import { VerdictChrome } from "./VerdictChrome";

export function VerdictIndexPage({
  locale,
  verdicts,
}: {
  locale: VerdictLocale;
  verdicts: Verdict[];
}) {
  const copy = copyFor(locale);
  const portugal = verdicts.filter((item) => item.country === "Portugal");
  const brazil = verdicts.filter(
    (item) => item.country === "Brasil" || item.country === "Brazil",
  );
  const grouped = locale === "en";

  return (
    <VerdictChrome locale={locale}>
      <section className="hero">
        <p className="eyebrow">{copy.nav}</p>
        <h1>{copy.indexTitle}</h1>
        <p className="hero-lead">{copy.indexLead}</p>
      </section>

      {grouped ? (
        <>
          <section className="block" aria-labelledby="portugal-verdicts">
            <div className="block-heading">
              <p className="section-index">01</p>
              <div>
                <h2 id="portugal-verdicts">{copy.countryPortugal}</h2>
                <p>Original language: Portuguese (Portugal)</p>
              </div>
            </div>
            <div className="verdict-grid">
              {portugal.map((verdict) => (
                <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
              ))}
            </div>
          </section>
          <section className="block" aria-labelledby="brazil-verdicts">
            <div className="block-heading">
              <p className="section-index">02</p>
              <div>
                <h2 id="brazil-verdicts">{copy.countryBrazil}</h2>
                <p>Original language: Portuguese (Brazil)</p>
              </div>
            </div>
            <div className="verdict-grid">
              {brazil.map((verdict) => (
                <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="verdict-grid">
          {verdicts.map((verdict) => (
            <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
          ))}
        </div>
      )}
    </VerdictChrome>
  );
}
