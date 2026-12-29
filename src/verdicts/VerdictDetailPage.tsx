import { contactMailto, site } from "../data/site";
import {
  verdictIndexPath,
  type Verdict,
  type VerdictLocale,
} from "../data/verdicts";
import { copyFor } from "./copy";
import { Seal } from "./Seal";
import { VerdictChrome } from "./VerdictChrome";
import { VerdictGallery } from "./VerdictGallery";

function localeHrefs(locale: VerdictLocale, verdict: Verdict) {
  const raw = verdict.slug.replace(/^(pt|br)-/, "");
  if (locale === "pt") {
    return {
      pt: `/vereditos/${raw}/`,
      br: "/br/vereditos/",
      en: "/en/verdicts/",
    };
  }
  if (locale === "br") {
    return {
      pt: "/vereditos/",
      br: `/br/vereditos/${raw}/`,
      en: "/en/verdicts/",
    };
  }
  return {
    pt: "/vereditos/",
    br: "/br/vereditos/",
    en: `/en/verdicts/${verdict.slug}/`,
  };
}

export function VerdictDetailPage({
  locale,
  verdict,
}: {
  locale: VerdictLocale;
  verdict: Verdict;
}) {
  const copy = copyFor(locale);
  const mailto = contactMailto();

  return (
    <VerdictChrome locale={locale} localeHrefs={localeHrefs(locale, verdict)}>
      <p className="verdict-back">
        <a href={verdictIndexPath(locale)}>{copy.back}</a>
      </p>
      <section className="hero verdict-hero">
        <p className="eyebrow">
          {copy.category[verdict.category]}
          {locale === "en" ? ` · ${verdict.country}` : ""}
          {verdict.regulator ? ` · ${verdict.regulator}` : ""}
          {` · ${verdict.date}`}
        </p>
        <h1>{verdict.title}</h1>
        <p className="hero-lead">{verdict.summary}</p>
      </section>

      <Seal verdict={verdict} locale={locale} />

      {verdict.betting ? <p className="responsible">{copy.responsible}</p> : null}

      {verdict.series === "casa-legal" ? (
        <p className="casa-legal-srij">
          <a
            href="https://www.srij.turismodeportugal.pt/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SRIJ
          </a>
        </p>
      ) : null}

      {verdict.notice ? (
        <aside className="notice casa-legal-notice" aria-label="Nota de estado">
          <p>{verdict.notice}</p>
        </aside>
      ) : null}

      {verdict.officialUrl ? (
        <div className="casa-legal-official">
          <a
            className="cta"
            href={verdict.officialUrl}
            target="_blank"
            rel="nofollow noopener"
          >
            {verdict.officialLabel ?? "Site oficial"}
          </a>
          <p>Se no futuro houver ligação de afiliado, será sempre identificada.</p>
        </div>
      ) : null}

      {verdict.criteria ? (
        <section className="casa-legal-scores" aria-labelledby="criterios-titulo">
          <h2 id="criterios-titulo">Pontuação por critério</h2>
          <table className="casa-legal-table">
            <thead>
              <tr>
                <th>Critério</th>
                <th>Pontuação</th>
                <th>Máximo</th>
              </tr>
            </thead>
            <tbody>
              {verdict.criteria.map((row) => (
                <tr key={row.name}>
                  <td>
                    {row.name}
                    {row.note ? ` — ${row.note}` : ""}
                  </td>
                  <td>{row.score}</td>
                  <td>{row.max}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}

      <VerdictGallery verdict={verdict} locale={locale} />

      <section className="verdict-body" aria-labelledby="texto-titulo">
        <h2 id="texto-titulo">{copy.fullText}</h2>
        {verdict.body.map((block, index) =>
          block.type === "li" ? (
            <p key={index} className="verdict-bullet">
              {block.text}
            </p>
          ) : (
            <p key={index}>{block.text}</p>
          ),
        )}
      </section>

      <details className="verdict-slides-text">
        <summary>{copy.slideText}</summary>
        {verdict.slides.map((slide, index) => (
          <article key={index}>
            <h3>
              Slide {String(index + 1).padStart(2, "0")}
            </h3>
            {slide.map((line, lineIndex) => (
              <p key={lineIndex}>{line}</p>
            ))}
          </article>
        ))}
      </details>

      <section className="verdict-sources" aria-labelledby="fontes-titulo">
        <h2 id="fontes-titulo">
          {verdict.sourcesFromSlides ? copy.sourcesFromSlides : copy.sources}
        </h2>
        <ul>
          {verdict.sources.map((source) => (
            <li key={source.label}>
              {source.href ? (
                <a href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              ) : (
                source.label
              )}
            </li>
          ))}
        </ul>
        <p className="verdict-check">{copy.lastCheck}</p>
      </section>

      <aside className="notice verdict-reply" aria-labelledby="resposta-titulo">
        <p className="notice-kicker">{copy.replyTitle}</p>
        <h2 id="resposta-titulo">{copy.replyTitle}</h2>
        <p>
          {copy.reply}{" "}
          {mailto ? <a href={mailto}>{site.contactEmail}</a> : site.contactEmail}
        </p>
      </aside>

      <aside className="notice">
        <p className="notice-kicker">{locale === "en" ? "Disclaimer" : locale === "br" ? "Aviso" : "Aviso"}</p>
        <p>{copy.disclaimer}</p>
      </aside>
    </VerdictChrome>
  );
}
