import { useMemo, useRef, useState } from "react";
import { ContactsSection, FooterContacts } from "../ContactLinks";
import { LocaleCards } from "../LocaleCards";
import { LocaleSwitch } from "../LocaleSwitch";
import { LatestVerdicts } from "../verdicts/LatestVerdicts";
import { VerdictsNav } from "../verdicts/VerdictsNav";
import {
  bettingOperators,
  bettingRegions,
  finance,
  financeRegions,
  isAffiliateLink,
  resolveHref,
  tools,
  type CategoryId,
  type Entity,
} from "../data/global-entities";
import { contactMailto, site } from "../data/site";

type FilterId = "all" | CategoryId;

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "finance", label: "Finance" },
  { id: "betting", label: "Betting" },
  { id: "tools", label: "Registers & tools" },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span className="brand-mark-letters">VF</span>
      <span className="brand-mark-dots">
        <span />
        <span />
        <span />
      </span>
    </span>
  );
}

function matchesQuery(entity: Entity, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack =
    `${entity.name} ${entity.description} ${entity.badge} ${entity.region}`.toLowerCase();
  return haystack.includes(query);
}

function EntityCard({ entity }: { entity: Entity }) {
  const href = resolveHref(entity);
  const affiliate = isAffiliateLink(entity);

  return (
    <article className="entity-card">
      <div className="entity-card-top">
        <div>
          <h3>{entity.name}</h3>
          {entity.domain ? <p className="entity-domain">{entity.domain}</p> : null}
        </div>
        <span className="reg-badge">{entity.badge}</span>
      </div>
      <p className="entity-description">{entity.description}</p>
      {entity.registerUrl ? (
        <a
          className="register-link"
          href={entity.registerUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {entity.registerLabel ?? "Check official register"}
        </a>
      ) : null}
      {href ? (
        <a
          className="cta"
          href={href}
          target="_blank"
          rel={affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer"}
        >
          {entity.ctaLabel}
        </a>
      ) : (
        <span className="cta cta-disabled">Link unavailable</span>
      )}
    </article>
  );
}

function App() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const normalizedQuery = query.trim().toLowerCase();

  function selectFilter(next: FilterId) {
    setFilter(next);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const visibleFinance = useMemo(
    () =>
      (filter === "all" || filter === "finance" ? finance : []).filter((entity) =>
        matchesQuery(entity, normalizedQuery),
      ),
    [filter, normalizedQuery],
  );
  const visibleBetting = useMemo(
    () =>
      (filter === "all" || filter === "betting" ? bettingOperators : []).filter(
        (entity) => matchesQuery(entity, normalizedQuery),
      ),
    [filter, normalizedQuery],
  );
  const visibleTools = useMemo(
    () =>
      (filter === "all" || filter === "tools" ? tools : []).filter((entity) =>
        matchesQuery(entity, normalizedQuery),
      ),
    [filter, normalizedQuery],
  );

  const hasResults =
    visibleFinance.length + visibleBetting.length + visibleTools.length > 0;

  return (
    <div className="page">
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <VerdictsNav locale="en" />
            <LocaleSwitch current="en" />
            <p className="handle">@vereditofinanceiro</p>
          </div>
        </div>
      </header>

      <main id="content" className="shell">
        <section className="hero" id="top">
          <p className="eyebrow">
            <span className="eyebrow-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Transparency · Regulated entities
          </p>
          <h1>Regulated finance and licensed betting, by region</h1>
          <p className="hero-lead">
            A factual directory of brokers listed only where a public licence
            could be confirmed, plus licensed betting operators by jurisdiction
            and official registers.
          </p>
        </section>

        <LocaleCards locale="en" />

        <LatestVerdicts locale="en" />

        <aside className="notice" aria-labelledby="disclosure-title">
          <p className="notice-kicker">Affiliate disclosure</p>
          <h2 id="disclosure-title">Transparency and affiliates</h2>
          <p>
            Some links on this page may be affiliate links. If you open an
            account through them, Veredito Financeiro may receive a commission
            at no extra cost to you. At present, only TradingView uses an
            affiliate link. Other buttons open the official site.
          </p>
          <p>
            This page is informational only. It is not financial advice, not an
            investment recommendation, and not an invitation to gamble.
          </p>
        </aside>

        <label className="search-label" htmlFor="entity-search">
          Search entities
        </label>
        <input
          id="entity-search"
          className="search-field"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, regulator or region"
          autoComplete="off"
        />

        <div className="filters" role="tablist" aria-label="Filter by category">
          {filters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={selected ? "filter is-active" : "filter"}
                onClick={() => selectFilter(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div ref={resultsRef} id="results" className="results">
          {!hasResults ? (
            <p className="empty-results">No entities match this search.</p>
          ) : null}

          {visibleFinance.length > 0 ? (
            <section className="block" aria-labelledby="finance-title">
              <div className="block-heading">
                <p className="section-index">01</p>
                <div>
                  <h2 id="finance-title">Finance by region</h2>
                  <p>
                    Brokers are listed only in regions where a public licence
                    and client access could be confirmed. Always check the
                    official register before opening an account.
                  </p>
                </div>
              </div>
              {financeRegions.map((region) => {
                const items = visibleFinance.filter(
                  (entity) => entity.region === region.id,
                );
                if (items.length === 0) {
                  return null;
                }

                return (
                  <div key={region.id} className="region-block">
                    <h3 className="region-title">{region.title}</h3>
                    <p className="region-intro">{region.intro}</p>
                    <div className="card-grid">
                      {items.map((entity) => (
                        <EntityCard key={entity.id} entity={entity} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </section>
          ) : null}

          {visibleBetting.length > 0 ? (
            <section className="block" aria-labelledby="betting-title">
              <div className="block-heading">
                <p className="section-index">02</p>
                <div>
                  <h2 id="betting-title">Betting, only where legal</h2>
                  <p>
                    Gambling laws vary by country — only use operators licensed
                    where you live. Confirm the current licence on the official
                    register for that jurisdiction.
                  </p>
                </div>
              </div>

              <p className="responsible">
                18+ or the local legal age · Gamble responsibly
              </p>
              <p className="responsible-links">
                Support:{" "}
                <a
                  href="https://www.gambleaware.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GambleAware
                </a>
                {" · "}
                <a
                  href="https://www.gamcare.org.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GamCare
                </a>
                {" · "}
                <a
                  href="https://gamblingtherapy.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Gambling Therapy
                </a>
              </p>

              <aside className="notice notice-legal" aria-labelledby="brazil-title">
                <p className="notice-kicker">Brazil</p>
                <h2 id="brazil-title">No betting links for Brazil</h2>
                <p>
                  While Brazil’s Provisional Measure 1.394/2026 remains in
                  force, this page does not list betting operators or betting
                  links for Brazil. See the Brazil page for regulated financial
                  brokers and official verification tools.
                </p>
                <p>
                  <a href="/br/">Open the Brazil page</a>
                </p>
              </aside>

              {bettingRegions.map((region) => {
                const items = visibleBetting.filter(
                  (entity) => entity.region === region.id,
                );
                if (items.length === 0) {
                  return null;
                }

                return (
                  <div key={region.id} className="region-block">
                    <h3 className="region-title">
                      {region.title} · {region.age}
                    </h3>
                    <p className="region-intro">{region.intro}</p>
                    <div className="card-grid">
                      {items.map((entity) => (
                        <EntityCard key={entity.id} entity={entity} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </section>
          ) : null}

          {visibleTools.length > 0 ? (
            <section className="block" aria-labelledby="tools-title">
              <div className="block-heading">
                <p className="section-index">03</p>
                <div>
                  <h2 id="tools-title">Registers and tools</h2>
                  <p>
                    Official registers for checking a licence, plus TradingView
                    and Wise.
                  </p>
                </div>
              </div>
              <div className="card-grid">
                {visibleTools.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <section className="block faq" aria-labelledby="method-title">
          <div className="block-heading">
            <p className="section-index">04</p>
            <div>
              <h2 id="method-title">Methodology</h2>
              <p>How this list is built, and what it does not do.</p>
            </div>
          </div>
          <div className="faq-list">
            <article className="faq-item">
              <h3>How does a firm get listed?</h3>
              <p>
                A broker is listed only in a region where a public licence and
                client access could be confirmed from the firm’s own disclosures
                or the regulator’s register. A betting operator is listed only
                where the official licence list or register confirmed the
                licence. This is not a ranking.
              </p>
            </article>
            <article className="faq-item">
              <h3>Why are some well-known names missing?</h3>
              <p>
                If a current licence, an active authorised domain, or client
                access in that region could not be confirmed, the name was left
                out. The official register remains the source of truth.
              </p>
            </article>
            <article className="faq-item">
              <h3>Is this financial advice?</h3>
              <p>
                No. The page is informational only and is not financial advice
                or an investment recommendation.
              </p>
            </article>
          </div>
        </section>

        <ContactsSection locale="en" />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="brand">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </div>
          <p>
            Informational content only. Not financial advice. Gambling laws
            vary by country — only use operators licensed where you live. 18+
            or the local legal age.
          </p>
          {contactMailto() ? (
            <p className="footer-contact">
              Contact: <a href={contactMailto()}>{site.contactEmail}</a>
            </p>
          ) : null}
          <FooterContacts locale="en" />
          <p className="footer-handle">{site.handle} · Public analysis</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
