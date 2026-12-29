import { useMemo, useRef, useState } from "react";
import { ContactsSection, FooterContacts } from "../ContactLinks";
import { LocaleCards } from "../LocaleCards";
import { LocaleSwitch } from "../LocaleSwitch";
import { LatestVerdicts } from "../verdicts/LatestVerdicts";
import { VerdictsNav } from "../verdicts/VerdictsNav";
import {
  brokers,
  international,
  isAffiliateLink,
  resolveHref,
  tools,
  type CategoryId,
  type Entity,
} from "../data/br-entities";
import { contactMailto, site } from "../data/site";

type FilterId = "todas" | CategoryId;

const filters: { id: FilterId; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "corretoras", label: "Corretoras (CVM / B3)" },
  { id: "internacionais", label: "Exterior" },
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

function matchesQuery(entity: Entity, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack = `${entity.name} ${entity.description} ${entity.badge}`.toLowerCase();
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
  const [query, setQuery] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);
  const normalizedQuery = query.trim().toLowerCase();

  function selectFilter(next: FilterId) {
    setFilter(next);
    window.requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const visibleBrokers = useMemo(
    () =>
      (filter === "todas" || filter === "corretoras"
        ? brokers
        : []
      ).filter((entity) => matchesQuery(entity, normalizedQuery)),
    [filter, normalizedQuery],
  );
  const visibleInternational = useMemo(
    () =>
      (filter === "todas" || filter === "internacionais"
        ? international
        : []
      ).filter((entity) => matchesQuery(entity, normalizedQuery)),
    [filter, normalizedQuery],
  );
  const visibleTools = useMemo(
    () =>
      (filter === "todas" || filter === "ferramentas" ? tools : []).filter(
        (entity) => matchesQuery(entity, normalizedQuery),
      ),
    [filter, normalizedQuery],
  );

  const hasResults =
    visibleBrokers.length + visibleInternational.length + visibleTools.length > 0;

  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#topo">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <VerdictsNav locale="br" />
            <LocaleSwitch current="br" />
            <p className="handle">@vereditofinanceiro</p>
          </div>
        </div>
      </header>

      <main id="conteudo" className="shell">
        <section className="hero" id="topo">
          <p className="eyebrow">
            <span className="eyebrow-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Transparência · Entidades reguladas
          </p>
          <h1>Entidades Reguladas no Brasil</h1>
          <p className="hero-lead">
            Lista verificada de corretoras reguladas pela CVM e pela B3,
            plataformas para acesso a ativos no exterior e ferramentas oficiais
            de consulta.
          </p>
        </section>

        <LocaleCards locale="br" />

        <LatestVerdicts locale="br" />

        <aside className="notice" aria-labelledby="aviso-titulo">
          <p className="notice-kicker">Divulgação de afiliados</p>
          <h2 id="aviso-titulo">Transparência e afiliação</h2>
          <p>
            Alguns links desta página podem ser links de afiliado. Se você abrir
            uma conta ou se cadastrar por eles, o Veredito Financeiro pode
            receber uma comissão, sem custo adicional para você.
          </p>
          <p>
            Esta página lista apenas corretoras, plataformas financeiras e
            ferramentas oficiais. O conteúdo é estritamente informativo e não
            constitui recomendação de investimento nem aconselhamento
            financeiro.
          </p>
        </aside>

        <aside className="notice notice-legal" aria-labelledby="apostas-titulo">
          <p className="notice-kicker">Aviso regulatório</p>
          <h2 id="apostas-titulo">
            Por que esta página não lista casas de apostas
          </h2>
          <p>
            A Medida Provisória nº 1.394, de 25 de setembro de 2026, proibiu, em
            todo o território nacional, a exploração, a oferta, a intermediação
            e a publicidade de loterias de apostas de quota fixa. As
            autorizações concedidas com base na Lei nº 14.790/2023 foram
            extintas em 25 de outubro de 2026. A MP tramita no Congresso
            Nacional, com prazo de deliberação até 4 de março de 2027.
          </p>
          <p>
            Enquanto a MP 1.394/2026 estiver em vigor, o Veredito Financeiro não
            lista plataformas de apostas nem inclui links de afiliado de
            apostas nesta página do Brasil.
          </p>
          <p>
            Consulte a página oficial da{" "}
            <a
              href="https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas"
              target="_blank"
              rel="noopener noreferrer"
            >
              Secretaria de Prêmios e Apostas do Ministério da Fazenda
            </a>
            .
          </p>
        </aside>

        <label className="search-label" htmlFor="busca-entidades">
          Buscar entidade
        </label>
        <input
          id="busca-entidades"
          className="search-field"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nome, descrição ou regulador"
          autoComplete="off"
        />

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
          {!hasResults ? (
            <p className="empty-results">
              Nenhuma entidade encontrada para esta busca.
            </p>
          ) : null}

          {visibleBrokers.length > 0 ? (
            <section className="block" aria-labelledby="corretoras-titulo">
              <div className="block-heading">
                <p className="section-index">01</p>
                <div>
                  <h2 id="corretoras-titulo">
                    Corretoras reguladas no Brasil (CVM / B3)
                  </h2>
                  <p>
                    Corretoras e plataformas usadas no Brasil. Confirme sempre o
                    registro atual no Cadastro Geral da CVM.
                  </p>
                </div>
              </div>
              <div className="card-grid">
                {visibleBrokers.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}

          {visibleInternational.length > 0 ? (
            <section className="block" aria-labelledby="internacionais-titulo">
              <div className="block-heading">
                <p className="section-index">02</p>
                <div>
                  <h2 id="internacionais-titulo">
                    Corretoras internacionais e contas no exterior
                  </h2>
                  <p>
                    Plataformas usadas para acessar ativos no exterior ou manter
                    conta internacional. Confirme o cadastro e as regras
                    aplicáveis antes de abrir conta.
                  </p>
                </div>
              </div>
              <div className="card-grid">
                {visibleInternational.map((entity) => (
                  <EntityCard key={entity.id} entity={entity} />
                ))}
              </div>
            </section>
          ) : null}

          {visibleTools.length > 0 ? (
            <section className="block" aria-labelledby="ferramentas-titulo">
              <div className="block-heading">
                <p className="section-index">03</p>
                <div>
                  <h2 id="ferramentas-titulo">
                    Ferramentas e verificação oficial
                  </h2>
                  <p>
                    Gráficos de mercado e links diretos para a CVM, o Banco
                    Central e a Secretaria de Prêmios e Apostas.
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

        <section className="block faq" aria-labelledby="metodologia-titulo">
          <div className="block-heading">
            <p className="section-index">04</p>
            <div>
              <h2 id="metodologia-titulo">Metodologia e perguntas frequentes</h2>
              <p>
                Como esta lista é montada e o que ela não faz.
              </p>
            </div>
          </div>
          <div className="faq-list">
            <article className="faq-item">
              <h3>Como as entidades entram nesta lista?</h3>
              <p>
                Entram apenas corretoras e ferramentas com site oficial
                verificado e atuação conhecida no mercado brasileiro ou no
                acesso de brasileiros a ativos no exterior. A lista não é um
                ranking e não recomenda nenhuma instituição.
              </p>
            </article>
            <article className="faq-item">
              <h3>Como confirmo se uma corretora é regulada?</h3>
              <p>
                Consulte o Cadastro Geral da CVM e a busca de instituições do
                Banco Central. O registro pode mudar; a consulta oficial
                prevalece sobre esta página.
              </p>
            </article>
            <article className="faq-item">
              <h3>Por que não há casas de apostas nesta página?</h3>
              <p>
                Porque a MP 1.394/2026 proíbe a exploração, a oferta e a
                publicidade de apostas de quota fixa no Brasil. Enquanto essa
                medida estiver em vigor, esta página não lista essas
                plataformas.
              </p>
            </article>
            <article className="faq-item">
              <h3>O que é a divulgação de afiliados?</h3>
              <p>
                Se um link de afiliado for ativado no futuro, o botão usará
                esse destino e a página continuará identificando a relação. Os
                links da CVM, do Banco Central e da SPA permanecem sem
                afiliação.
              </p>
            </article>
          </div>
        </section>

        <ContactsSection locale="br" />
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="brand">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </div>
          <p>
            Conteúdo exclusivamente informativo. Não constitui recomendação de
            investimento nem aconselhamento financeiro.
          </p>
          {contactMailto() ? (
            <p className="footer-contact">
              Contato: <a href={contactMailto()}>{site.contactEmail}</a>
            </p>
          ) : null}
          <FooterContacts locale="br" />
          <p className="footer-handle">{site.handle} · Análise pública</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
