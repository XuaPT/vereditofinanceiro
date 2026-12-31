import type { ReactNode } from "react";
import { ContactsSection } from "../ContactLinks";
import { SiteFooter } from "../SiteFooter";
import type { VerdictLocale } from "../data/verdicts";
import { LocaleSwitch } from "../LocaleSwitch";
import { BrandMark } from "./BrandMark";
import { copyFor } from "./copy";
import { VerdictsNav } from "./VerdictsNav";

export function VerdictChrome({
  locale,
  localeHrefs,
  children,
}: {
  locale: VerdictLocale;
  localeHrefs?: { pt?: string; br?: string; en?: string };
  children: ReactNode;
}) {
  const copy = copyFor(locale);
  const home = locale === "br" ? "/br/" : locale === "en" ? "/en/" : "/";

  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        {copy.skip}
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href={home}>
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </a>
          <div className="header-meta">
            <VerdictsNav locale={locale} />
            <LocaleSwitch current={locale} hrefs={localeHrefs} />
          </div>
        </div>
      </header>
      <main id="conteudo" className="shell">
        {children}
        <ContactsSection locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
