import { useMemo, useState } from "react";
import { casaLegalVerdicts } from "../data/casa-legal";
import type { Verdict, VerdictCategory, VerdictLocale } from "../data/verdicts";
import { copyFor } from "./copy";
import { VerdictCard } from "./VerdictCard";
import { VerdictChrome } from "./VerdictChrome";

const EN_COUNTRIES = ["UK", "USA", "Spain", "Australia", "USA/Canada"] as const;

type FilterId = "all" | VerdictCategory;

export function VerdictIndexPage({
  locale,
  verdicts,
}: {
  locale: VerdictLocale;
  verdicts: Verdict[];
}) {
  const copy = copyFor(locale);
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = useMemo(
    () =>
      filter === "all"
        ? verdicts
        : verdicts.filter((item) => item.category === filter),
    [filter, verdicts],
  );

  return (
    <VerdictChrome locale={locale}>
      <section className="hero">
        <p className="eyebrow">{copy.nav}</p>
        <h1>{copy.indexTitle}</h1>
        <p className="hero-lead">{copy.indexLead}</p>
      </section>

      {locale === "pt" ? (
        <section className="casa-legal-block" aria-labelledby="casa-legal-titulo">
          <p className="notice-kicker">Portugal</p>
          <h2 id="casa-legal-titulo">Casa legal à lupa</h2>
          <p>
            Operadores licenciados pelo SRIJ, avaliados com os mesmos critérios
            públicos. O índice é independente de qualquer afiliação.
          </p>
          <p>
            <a href="/vereditos/casa-legal-metodologia/">Ver a metodologia →</a>
          </p>
          <p className="responsible">+18 | Jogue com responsabilidade.</p>
          <p>
            <a href="https://www.srij.turismodeportugal.pt/" target="_blank" rel="noopener noreferrer">
              SRIJ
            </a>
          </p>
          <div className="verdict-grid">
            {casaLegalVerdicts.map((verdict) => (
              <VerdictCard key={verdict.slug} verdict={verdict} locale="pt" />
            ))}
          </div>
        </section>
      ) : null}

      {locale === "en" ? (
        <>
          <div className="filters" role="tablist" aria-label="Filter verdicts">
            {(
              [
                ["all", "All"],
                ["trading", copy.category.trading],
                ["apostas", copy.category.apostas],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                className={filter === id ? "filter is-active" : "filter"}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          {EN_COUNTRIES.map((country, index) => {
            const items = visible.filter((item) => item.country === country);
            if (items.length === 0) {
              return null;
            }
            return (
              <section
                key={country}
                className="block"
                aria-labelledby={`country-${country}`}
              >
                <div className="block-heading">
                  <p className="section-index">{String(index + 1).padStart(2, "0")}</p>
                  <div>
                    <h2 id={`country-${country}`}>{country}</h2>
                  </div>
                </div>
                <div className="verdict-grid">
                  {items.map((verdict) => (
                    <VerdictCard
                      key={verdict.slug}
                      verdict={verdict}
                      locale={locale}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      ) : (
        <>
          {locale === "pt" ? (
            <h2 className="verdict-list-title">Vereditos</h2>
          ) : null}
          <div className="verdict-grid">
            {verdicts.map((verdict) => (
              <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
            ))}
          </div>
        </>
      )}
    </VerdictChrome>
  );
}
