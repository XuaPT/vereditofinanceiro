import {
  coverSrc,
  verdictPath,
  type Verdict,
  type VerdictLocale,
} from "../data/verdicts";
import { copyFor } from "./copy";
import { Seal } from "./Seal";

export function VerdictCard({
  verdict,
  locale,
}: {
  verdict: Verdict;
  locale: VerdictLocale;
}) {
  const copy = copyFor(locale);
  return (
    <a className="verdict-card" href={verdictPath(locale, verdict)}>
      <picture>
        <source srcSet={coverSrc(verdict, 1, "webp")} type="image/webp" />
        <img
          src={coverSrc(verdict, 1, "jpg")}
          alt={verdict.title}
          width={1080}
          height={1350}
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="verdict-card-body">
        <div className="verdict-card-tags">
          <span className="verdict-tag">{copy.category[verdict.category]}</span>
          {locale === "en" ? (
            <span className="verdict-tag">{verdict.country}</span>
          ) : null}
          {verdict.regulator ? (
            <span className="verdict-tag">{verdict.regulator}</span>
          ) : null}
          <span className="verdict-date">{verdict.date}</span>
        </div>
        <h2>{verdict.title}</h2>
        <Seal verdict={verdict} locale={locale} />
      </div>
    </a>
  );
}
