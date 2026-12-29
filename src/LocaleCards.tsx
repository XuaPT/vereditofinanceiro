type Locale = "pt" | "br" | "en";

type Card = {
  href: string;
  title: string;
  description: string;
  cta: string;
};

const cards: Record<Locale, Card[]> = {
  pt: [
    {
      href: "/br/",
      title: "🇧🇷 Brasil — entidades financeiras reguladas pela CVM/BCB",
      description:
        "Página em português do Brasil com corretoras reguladas e ferramentas oficiais de consulta.",
      cta: "Abrir página do Brasil →",
    },
    {
      href: "/en/",
      title: "🌍 Internacional — brokers e apostas por país, só onde é legal",
      description:
        "Diretório em inglês com brokers por região e operadores de apostas apenas onde a licença é confirmada.",
      cta: "Abrir página internacional →",
    },
  ],
  br: [
    {
      href: "/",
      title: "🇵🇹 Portugal — entidades reguladas",
      description:
        "Página em português europeu com corretoras da UE/CMVM e ferramentas oficiais.",
      cta: "Abrir página de Portugal →",
    },
    {
      href: "/en/",
      title: "🌍 Internacional — corretoras reguladas por região",
      description:
        "Diretório em inglês com corretoras listadas por região, apenas onde a licença pôde ser confirmada.",
      cta: "Abrir página internacional →",
    },
  ],
  en: [
    {
      href: "/",
      title: "🇵🇹 Portugal — regulated entities",
      description:
        "European Portuguese page with EU/CMVM brokers and official verification tools.",
      cta: "Open the Portugal page →",
    },
    {
      href: "/br/",
      title: "🇧🇷 Brazil — CVM/BCB regulated financial entities",
      description:
        "Brazilian Portuguese page with regulated brokers and official consultation tools.",
      cta: "Open the Brazil page →",
    },
  ],
};

const headings: Record<Locale, string> = {
  pt: "Outras páginas",
  br: "Outras páginas",
  en: "Other pages",
};

export function LocaleCards({ locale }: { locale: Locale }) {
  return (
    <section className="locale-cards" aria-labelledby="locale-cards-titulo">
      <h2 id="locale-cards-titulo" className="visually-hidden">
        {headings[locale]}
      </h2>
      <div className="locale-card-grid">
        {cards[locale].map((card) => (
          <a key={card.href} className="locale-card" href={card.href}>
            <strong>{card.title}</strong>
            <span>{card.description}</span>
            <span className="locale-card-cta">{card.cta}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
