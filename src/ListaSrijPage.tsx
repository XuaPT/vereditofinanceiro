import { LocaleSwitch } from "./LocaleSwitch";
import {
  SRIJ_LIST_UPDATED,
  SRIJ_LIST_URL,
  SITE_CHECKED,
  legalPath,
  licenceLine,
  licenceType,
  srijOperators,
  statusLine,
} from "./data/srij-lista";
import { verdictPath } from "./data/verdicts";
import { SiteFooter } from "./SiteFooter";
import { BrandMark } from "./verdicts/BrandMark";
import { VerdictsNav } from "./verdicts/VerdictsNav";

export function ListaSrijPage() {
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="/">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <a className="header-nav-link" href="/lista-srij/">
              Lista SRIJ
            </a>
            <VerdictsNav locale="pt" />
            <LocaleSwitch current="pt" />
          </div>
        </div>
      </header>
      <main id="conteudo" className="shell">
        <section className="hero hero-compact">
          <p className="eyebrow">Portugal · SRIJ</p>
          <h1>Lista SRIJ: casas de apostas com licença em Portugal</h1>
          <p className="hero-lead">
            Tabela das 19 marcas já analisadas neste site, com o tipo de licença
            e o estado indicados nas páginas «à lupa». Lista do SRIJ atualizada a{" "}
            {SRIJ_LIST_UPDATED}. Páginas consultadas a {SITE_CHECKED}.
          </p>
        </section>
        <p className="responsible">+18 | Jogue com responsabilidade.</p>
        <p>
          Confirme sempre a lista oficial:{" "}
          <a href={SRIJ_LIST_URL} target="_blank" rel="noopener noreferrer">
            entidades licenciadas do SRIJ
          </a>
          .
        </p>
        <div className="srij-list-cards">
          {srijOperators.map((operator) => (
            <article key={operator.slug} className="srij-list-card">
              <h2>{operator.listName}</h2>
              <p>
                <strong>Tipo:</strong> {licenceType(operator)}
              </p>
              <p>
                <strong>Estado:</strong> {statusLine(operator)}
              </p>
              <p>
                <strong>Índice:</strong> {operator.index}/10
              </p>
              <p>{licenceLine(operator).replace(/^Licença — /, "")}</p>
              <p>
                <a href={verdictPath("pt", operator)}>Ver à lupa</a>
                {" · "}
                <a href={legalPath(operator)}>É legal?</a>
              </p>
            </article>
          ))}
        </div>
        <div className="casa-legal-table-wrap srij-list-table-wrap">
          <table className="casa-legal-table srij-list-table">
            <thead>
              <tr>
                <th>Casa</th>
                <th>Tipo</th>
                <th>Estado</th>
                <th>Índice</th>
                <th>Licença</th>
                <th>Análise</th>
              </tr>
            </thead>
            <tbody>
              {srijOperators.map((operator) => (
                <tr key={operator.slug}>
                  <td>{operator.listName}</td>
                  <td>{licenceType(operator)}</td>
                  <td>{statusLine(operator)}</td>
                  <td>{operator.index}/10</td>
                  <td>{licenceLine(operator).replace(/^Licença — /, "")}</td>
                  <td>
                    <a href={verdictPath("pt", operator)}>Ver à lupa</a>
                    {" · "}
                    <a href={legalPath(operator)}>É legal?</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Última atualização desta página: {SITE_CHECKED}.</p>
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}
