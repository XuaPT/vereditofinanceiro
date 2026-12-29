import type { VerdictLocale } from "../data/verdicts";
import { verdictIndexPath } from "../data/verdicts";
import { copyFor } from "./copy";

export function VerdictsNav({ locale }: { locale: VerdictLocale }) {
  return (
    <a className="header-nav-link" href={verdictIndexPath(locale)}>
      {copyFor(locale).nav}
    </a>
  );
}
