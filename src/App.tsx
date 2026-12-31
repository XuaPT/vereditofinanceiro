import { useMemo, useRef, useState } from "react";
import {
  bettingOperators,
  brokers,
  casinoOperators,
  isAffiliateLink,
  resolveHref,
  tools,
  type CategoryId,
  type Entity,
} from "./data/entities";
import { ContactsSection, FooterContacts } from "./ContactLinks";
import { contactMailto, site } from "./data/site";
import { LocaleSwitch } from "./LocaleSwitch";
import { LicensedOperators } from "./LicensedOperators";
import { LatestVerdicts } from "./verdicts/LatestVerdicts";
import { VerdictsNav } from "./verdicts/VerdictsNav";

type FilterId = "todas" | CategoryId;

const filters: { id: FilterId; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "corretoras", label: "Corretoras (UE/CMVM)" },
  { id: "apostas", label: "Apostas (SRIJ)" },
  { id: "casino", label: "Casino & Póquer (SRIJ)" },
  { id: "ferramentas", label: "Ferramentas" },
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
        <span className="cta cta-disabled">Link indisponível</span>
      )}
    </article>
  );
}

function App() {
  const [filter, setFilter] = useState<FilterId>("todas");
  const resultsRef = useRef<HTMLDivElement>(null);

  function selectFilter(next: FilterId) {
    setFilter(next);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const visible = useMemo(
    () => ({
      corretoras: filter === "todas" || filter === "corretoras",
      apostas: filter === "todas" || filter === "apostas",
      casino: filter === "todas" || filter === "casino",
      ferramentas: filter === "todas" || filter === "ferramentas",
    }),
    [filter],
  );

  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#topo">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <a className="header-nav-link" href="/lista-srij/">
              Lista SRIJ
            </a>
            <VerdictsNav locale="pt" />
            <LocaleSwitch current="pt" />
            <p className="handle">@vereditofinanceiro</p>
          </div>
        </div>
      </header>

      <main id="conteudo" className="shell">
        <section className="hero hero-compact" id="topo">
          <p className="eyebrow">
            <span className="eyebrow-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Transparência · Entidades reguladas
          </p>
          <h1>Entidades Reguladas em Portugal</h1>
          <p className="hero-lead">
            Lista verificada de corretoras autorizadas na UE/CMVM, entidades de
            jogo licenciadas pelo SRIJ e ferramentas de análise.
          </p>
        </section>

        <LicensedOperators />

        <LatestVerdicts locale="pt" />

        <aside className="notice" aria-labelledby="aviso-titulo">
          <p className="notice-kicker">Aviso</p>
          <h2 id="aviso-titulo">Aviso de Transparência e Afiliação</h2>
          <p>
            Alguns links desta página podem ser links de afiliado. Se abrir uma
            conta ou se registar através deles, o Veredito Financeiro pode
            receber uma comissão, sem qualquer custo adicional para si.
          </p>
          <p>
            O Veredito Financeiro lista apenas entidades reguladas. O conteúdo é
            estritamente informativo e não constitui aconselhamento financeiro,
            recomendação de investimento nem incentivo ao jogo.
          </p>
        </aside>

        <div className="filters" role="tablist" aria-label="Filtrar por categoria">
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

        <div ref={resultsRef} id="resultados" className="results">
          {visible.corretoras ? (
            <section className="block" aria-labelledby="corretoras-titulo">
              <div className="block-heading">
                <p className="section-index">01</p>
                <div>
                  <h2 id="corretoras-titulo">
                    Corretoras e Plataformas Financeiras Reguladas (UE / CMVM)
                  </h2>
                  <p>
                    Corretoras e plataformas usadas em Portugal, com supervisão
                    na União Europeia. Confirme sempre o registo atual na CMVM.
                  </p>
                </div>
              </div>
              <div className="card-grid">
                {brokers.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}

          {visible.apostas || visible.casino ? (
            <div className="srij-banner srij-banner-lead">
              <p className="srij-banner-label">Lista oficial SRIJ · 18 marcas ativas</p>
              <p>
                Lista atualizada a 21 de dezembro de 2026 e consultada a 28 de
                dezembro de 2026: 10 marcas com apostas desportivas e casino, e 8
                marcas de casino, póquer ou bingo, todas em domínios .pt. A Moosh
                é a única entidade com a atividade totalmente suspensa. Consulte
                sempre a lista oficial antes de jogar.
              </p>
            </div>
          ) : null}

          {visible.apostas ? (
            <section className="block" aria-labelledby="apostas-titulo">
              <div className="block-heading">
                <p className="section-index">02</p>
                <div>
                  <h2 id="apostas-titulo">
                    Apostas Desportivas Licenciadas em Portugal (SRIJ .pt)
                  </h2>
                  <p>
                    As 10 marcas ativas com licença de apostas desportivas à cota
                    e casino, no domínio .pt indicado pelo SRIJ.
                  </p>
                </div>
              </div>

              <p className="responsible">+18 | Jogue com responsabilidade.</p>

              <div className="card-grid">
                {bettingOperators.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}

          {visible.casino ? (
            <section className="block" aria-labelledby="casino-titulo">
              <div className="block-heading">
                <p className="section-index">03</p>
                <div>
                  <h2 id="casino-titulo">Casino, Póquer e Bingo (SRIJ .pt)</h2>
                  <p>
                    As 8 marcas ativas cuja oferta atual é casino, póquer ou
                    bingo. Na Nossa Aposta e na Luckia, a licença de apostas
                    desportivas está temporariamente suspensa.
                  </p>
                </div>
              </div>

              <p className="responsible">+18 | Jogue com responsabilidade.</p>

              <div className="card-grid">
                {casinoOperators.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}

          {visible.ferramentas ? (
            <section className="block" aria-labelledby="ferramentas-titulo">
              <div className="block-heading">
                <p className="section-index">04</p>
                <div>
                  <h2 id="ferramentas-titulo">
                    Ferramentas de Análise & Verificação Oficial
                  </h2>
                  <p>
                    Gráficos de mercado e ligações diretas às listas oficiais da
                    CMVM e do SRIJ.
                  </p>
                </div>
              </div>
              <div className="card-grid">
                {tools.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <ContactsSection locale="pt" />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="brand">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </div>
          <p>
            Conteúdo exclusivamente informativo. Não constitui aconselhamento
            financeiro nem incentivo ao jogo. +18 | Jogue com responsabilidade.
            Linha Vida / SICAD.
          </p>
          <p className="footer-help">
            Apoio: Linha 1414 (dias úteis, 10h–18h) ·{" "}
            <a href="https://www.icad.pt" target="_blank" rel="noopener noreferrer">
              icad.pt
            </a>
          </p>
          {contactMailto() ? (
            <p className="footer-contact">
              Contacto: <a href={contactMailto()}>{site.contactEmail}</a>
            </p>
          ) : null}
          <FooterContacts locale="pt" />
          <p className="footer-handle">{site.handle} · Análise pública</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
