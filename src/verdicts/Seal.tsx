import type { Verdict, VerdictLocale } from "../data/verdicts";
import { copyFor } from "./copy";

export function Seal({
  verdict,
  locale,
}: {
  verdict: Verdict;
  locale: VerdictLocale;
}) {
  const copy = copyFor(locale);
  return (
    <div className={`verdict-seal verdict-seal-${verdict.seal}`}>
      <span className="verdict-seal-score">
        {verdict.hideIndex ? "Selo" : `${verdict.index}/10`}
      </span>
      <span className="verdict-seal-meta">
        <strong>{verdict.hideIndex ? "Selo Veredito" : copy.indexName}</strong>
        <span>
          {verdict.indexLabel || copy.seal[verdict.seal]}
        </span>
      </span>
    </div>
  );
}
