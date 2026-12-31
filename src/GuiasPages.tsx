import {
  guideFromPath,
  guidePath,
  guides,
  paragraphText,
  type Guide,
  type GuideParagraph,
} from "./data/guias";

function GuideText({ paragraph }: { paragraph: GuideParagraph }) {
  if (typeof paragraph === "string") {
    return <>{paragraph}</>;
  }
  return (
    <>
      {paragraph.map((part, index) =>
        typeof part === "string" ? (
          <span key={`${part}-${index}`}>{part}</span>
        ) : (
          <a key={part.href + part.text} href={part.href} target="_blank" rel="noopener noreferrer">
            {part.text}
          </a>
        ),
      )}
    </>
  );
}
import { LocaleSwitch } from "./LocaleSwitch";
import { NewsletterSignup } from "./NewsletterSignup";
import { SiteFooter } from "./SiteFooter";
import { BrandMark } from "./verdicts/BrandMark";
import { VerdictsNav } from "./verdicts/VerdictsNav";

function GuiasHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="/">
          <BrandMark />
          <span className="brand-name">Veredito Financeiro</span>
        </a>
        <div className="header-meta">
          <a className="header-nav-link" href="/guias/">
            Guias
          </a>
          <a className="header-nav-link" href="/ferramentas/">
            Ferramentas
          </a>
          <VerdictsNav locale="pt" />
          <LocaleSwitch current="pt" />
        </div>
      </div>
    </header>
  );
}

export function GuiasIndexPage() {
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <GuiasHeader />
      <main id="conteudo" className="shell guia-page">
        <section className="hero hero-compact">
          <p className="eyebrow">Portugal · Guias</p>
          <h1>Guias de trading e investimento</h1>
          <p className="hero-lead">
            Sete guias factuais sobre custos, alavancagem, cursos, esquemas em
            pirâmide, copy trading, verificação de corretoras e bots com IA.
            Cada guia cita fontes oficiais. Não é aconselhamento financeiro.
          </p>
        </section>
        <ul className="guia-list">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <a href={guidePath(guide)}>
                <span className={`guia-index guia-index-${guide.seal}`}>
                  {guide.index}/10
                </span>
                <span>
                  <strong>{guide.title}</strong>
                  <span>{guide.answer}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <NewsletterSignup />
      <SiteFooter locale="pt" />
    </div>
  );
}

export function GuiaPage({ guide }: { guide: Guide }) {
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <GuiasHeader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <main id="conteudo" className="shell guia-page">
        <p className="verdict-back">
          <a href="/guias/">← Todos os guias</a>
        </p>
        <section className="hero hero-compact">
          <p className="eyebrow">Guia · carrossel {guide.carousel}</p>
          <h1>{guide.title}</h1>
        </section>
        <p className="guia-answer">{guide.answer}</p>
        {guide.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraphText(paragraph)}>
                <GuideText paragraph={paragraph} />
              </p>
            ))}
            {section.items ? (
              <ol>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            ) : null}
          </section>
        ))}
        <aside className={`verdict-seal verdict-seal-${guide.seal}`} aria-label="Veredito">
          <span className="verdict-seal-score">{guide.index}/10</span>
          <span className="verdict-seal-meta">
            <strong>Veredito · Índice de Transparência</strong>
            <span>{guide.indexLabel}</span>
          </span>
        </aside>
        <p>Não é aconselhamento financeiro.</p>
        <section className="guia-faq" aria-labelledby="faq-titulo">
          <h2 id="faq-titulo">Perguntas frequentes</h2>
          {guide.faq.map((item) => (
            <article key={item.question}>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </article>
          ))}
        </section>
        <section className="verdict-sources" aria-labelledby="fontes-titulo">
          <h2 id="fontes-titulo">Fontes</h2>
          <ul>
            {guide.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <NewsletterSignup />
      <SiteFooter locale="pt" />
    </div>
  );
}

export function GuiasRouter() {
  const path =
    typeof window === "undefined" ? guiasServerPath : window.location.pathname;
  if (path.replace(/\/+$/, "") === "/guias") {
    return <GuiasIndexPage />;
  }
  const guide = guideFromPath(path);
  if (!guide) {
    return <GuiasIndexPage />;
  }
  return <GuiaPage guide={guide} />;
}

let guiasServerPath = "/guias/";

export function setGuiasServerPath(path: string) {
  guiasServerPath = path;
}
