import { LocaleSwitch } from "./LocaleSwitch";
import {
  SRIJ_LIST_URL,
  legalPath,
  legalAnswer,
  licenceLine,
  srijOperators,
} from "./data/srij-lista";
import { verdictPath, type Verdict } from "./data/verdicts";
import { SiteFooter } from "./SiteFooter";
import { BrandMark } from "./verdicts/BrandMark";
import { VerdictsNav } from "./verdicts/VerdictsNav";

export function legalOperatorFromPath(pathname: string): Verdict | undefined {
  const slug = pathname.replace(/\/+$/, "").replace(/^\//, "");
  return srijOperators.find((operator) => legalPath(operator) === `/${slug}/`);
}

export function LegalCheckPage({ operator }: { operator: Verdict }) {
  const name = operator.listName || operator.title;
  const licence = licenceLine(operator).replace(/^Licença — /, "");
  const answer = legalAnswer(operator);
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `A ${name} é legal em Portugal?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `${answer} ${licence} Índice de Transparência: ${operator.index}/10 (${operator.indexLabel}).`,
        },
      },
    ],
  };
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <main id="conteudo" className="shell legal-check">
        <section className="hero hero-compact">
          <p className="eyebrow">Portugal · SRIJ</p>
          <h1>A {name} é legal em Portugal?</h1>
        </section>
        <p className="responsible">+18 | Jogue com responsabilidade.</p>
        <p>{answer}</p>
        <p>{licence}</p>
        <p>
          O Índice de Transparência publicado para a {name} é {operator.index}/10
          ({operator.indexLabel}).
        </p>
        <p>
          Pode ler a análise completa em{" "}
          <a href={verdictPath("pt", operator)}>{name} à lupa</a> e consultar a{" "}
          <a href="/lista-srij/">lista SRIJ deste site</a>. A lista oficial está
          em{" "}
          <a href={SRIJ_LIST_URL} target="_blank" rel="noopener noreferrer">
            srij.turismodeportugal.pt
          </a>
          .
        </p>
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}
