import { useMemo, useState } from "react";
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
        <div className="verdict-grid">
          {verdicts.map((verdict) => (
            <VerdictCard key={verdict.slug} verdict={verdict} locale={locale} />
          ))}
        </div>
      )}
    </VerdictChrome>
  );
}
