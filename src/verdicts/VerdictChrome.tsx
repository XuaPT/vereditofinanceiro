import type { ReactNode } from "react";
import { ContactsSection, FooterContacts } from "../ContactLinks";
import { contactMailto, site } from "../data/site";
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
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="brand">
            <BrandMark />
            <span className="brand-name">Veredito Financeiro</span>
          </div>
          <p>{copy.disclaimer}</p>
          {contactMailto() ? (
            <p className="footer-contact">
              {locale === "en" ? "Contact" : locale === "br" ? "Contato" : "Contacto"}:{" "}
              <a href={contactMailto()}>{site.contactEmail}</a>
            </p>
          ) : null}
          <FooterContacts locale={locale} />
          <p className="footer-handle">{site.handle} · {locale === "en" ? "Public analysis" : "Análise pública"}</p>
        </div>
      </footer>
    </div>
  );
}
