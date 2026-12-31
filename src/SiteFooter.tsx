import { FooterContacts } from "./ContactLinks";
import { contactMailto, site } from "./data/site";
import type { VerdictLocale } from "./data/verdicts";
import { BrandMark } from "./verdicts/BrandMark";

const copy = {
  pt: {
    privacy: "Privacidade",
    terms: "Termos",
    methodology: "Metodologia",
    disclaimer:
      "Conteúdo exclusivamente informativo. Não constitui aconselhamento financeiro nem incentivo ao jogo.",
    responsible: "+18 | Jogue com responsabilidade.",
    linha: "Linha Vida / SICAD.",
    support: "Apoio: Linha 1414 (dias úteis, 10h–18h)",
    statement:
      "Na secção portuguesa, o Veredito Financeiro liga exclusivamente a entidades de jogo licenciadas pelo SRIJ (Serviço de Regulação e Inspeção de Jogos) em Portugal.",
    contact: "Contacto",
    analysis: "Análise pública",
  },
  br: {
    privacy: "Privacidade",
    terms: "Termos",
    methodology: "Metodologia",
    disclaimer:
      "Conteúdo exclusivamente informativo. Não constitui recomendação de investimento nem aconselhamento financeiro.",
    responsible: "+18 | Jogue com responsabilidade.",
    linha: "",
    support: "",
    statement:
      "Na secção brasileira, o Veredito Financeiro não liga a operadores de apostas nem usa links de afiliado de apostas.",
    contact: "Contato",
    analysis: "Análise pública",
  },
  en: {
    privacy: "Privacy",
    terms: "Terms",
    methodology: "Methodology",
    disclaimer:
      "Informational content only. Not financial advice and not an invitation to gamble.",
    responsible: "18+ | Gamble responsibly.",
    linha: "",
    support: "",
    statement:
      "On the Portuguese section, Veredito Financeiro links only to gambling entities licensed by SRIJ (Serviço de Regulação e Inspeção de Jogos) in Portugal. The English pages do not link to gambling operators.",
    contact: "Contact",
    analysis: "Public analysis",
  },
} as const;

export function SiteFooter({ locale }: { locale: VerdictLocale }) {
  const text = copy[locale];
  const mailto = contactMailto();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="brand">
          <BrandMark />
          <span className="brand-name">Veredito Financeiro</span>
        </div>
        <nav className="footer-links" aria-label={locale === "en" ? "Legal" : "Informação legal"}>
          <a href="/privacidade/">{text.privacy}</a>
          <a href="/termos/">{text.terms}</a>
          <a href="/vereditos/casa-legal-metodologia/">{text.methodology}</a>
          {locale === "pt" ? <a href="/guias/">Guias</a> : null}
          {locale === "pt" ? <a href="/ferramentas/">Ferramentas</a> : null}
          {locale === "pt" ? (
            <a href="https://buttondown.com/vereditofinanceiro">Newsletter</a>
          ) : null}
        </nav>
        <p>{text.disclaimer}</p>
        <p className="footer-responsible">{text.responsible}</p>
        {locale === "pt" ? (
          <>
            <p>{text.linha}</p>
            <p className="footer-help">
              {text.support} ·{" "}
              <a href="https://www.icad.pt" target="_blank" rel="noopener noreferrer">
                icad.pt
              </a>
            </p>
          </>
        ) : null}
        {locale === "en" ? (
          <p className="footer-help">
            Support:{" "}
            <a href="https://www.gambleaware.org/" target="_blank" rel="noopener noreferrer">
              GambleAware
            </a>
            {" · "}
            <a href="https://www.gamcare.org.uk/" target="_blank" rel="noopener noreferrer">
              GamCare
            </a>
            {" · "}
            <a href="https://gamblingtherapy.org/" target="_blank" rel="noopener noreferrer">
              Gambling Therapy
            </a>
          </p>
        ) : null}
        <p className="footer-statement">{text.statement}</p>
        {mailto ? (
          <p className="footer-contact">
            {text.contact}: <a href={mailto}>{site.contactEmail}</a>
          </p>
        ) : null}
        <FooterContacts locale={locale} />
        <p className="footer-handle">
          {site.handle} · {text.analysis}
        </p>
      </div>
    </footer>
  );
}
