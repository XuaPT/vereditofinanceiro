/**
 * Links e entidades do hub Veredito Financeiro.
 *
 * Como colar um link de afiliado em segundos:
 * 1. Abra este ficheiro.
 * 2. Encontre a entidade (corretora, operador SRIJ ou ferramenta).
 * 3. Cole o link aprovado no campo affiliateUrl, entre aspas.
 * 4. Guarde o ficheiro.
 *
 * Se affiliateUrl estiver vazio (""), o botão usa officialUrl.
 * Os links oficiais da CMVM e do SRIJ devem permanecer sem afiliação.
 */

export type CategoryId = "corretoras" | "apostas" | "casino" | "ferramentas";

export type Entity = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  badge: string;
  domain?: string;
  officialUrl: string;
  affiliateUrl: string;
  ctaLabel: string;
};

export const brokers: Entity[] = [
  {
    id: "xtb",
    name: "XTB",
    category: "corretoras",
    description: "Ações, ETFs e CFDs, com sucursal registada em Portugal.",
    badge: "Regulada na UE — KNF · sucursal na CMVM",
    officialUrl: "https://www.xtb.com/pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "trading-212",
    name: "Trading 212",
    category: "corretoras",
    description: "Ações, ETFs e CFDs numa aplicação de investimento e negociação.",
    badge: "Regulada na UE — BaFin / CySEC · CMVM",
    officialUrl: "https://www.trading212.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "interactive-brokers",
    name: "Interactive Brokers (IBKR)",
    category: "corretoras",
    description: "Ações, ETFs, opções e futuros em mercados internacionais.",
    badge: "Regulada na UE — Banco Central da Irlanda",
    officialUrl: "https://www.interactivebrokers.ie/pt/home.php",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "degiro",
    name: "DEGIRO",
    category: "corretoras",
    description: "Ações e ETFs, com foco em execução a custos reduzidos.",
    badge: "Regulada na UE — BaFin / AFM",
    officialUrl: "https://www.degiro.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "trade-republic",
    name: "Trade Republic",
    category: "corretoras",
    description: "Banco e corretora: ações, ETFs e conta remunerada.",
    badge: "Regulada na UE — BaFin, Alemanha",
    officialUrl: "https://traderepublic.com/pt-pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "freedom24",
    name: "Freedom24",
    category: "corretoras",
    description: "Ações, ETFs e obrigações.",
    badge: "Regulada na UE — CySEC, Chipre",
    officialUrl: "https://freedom24.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "etoro",
    name: "eToro",
    category: "corretoras",
    description: "Ações, ETFs e CFDs.",
    badge: "Regulada na UE — CySEC, Chipre",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "lightyear",
    name: "Lightyear",
    category: "corretoras",
    description: "Ações e ETFs, sem comissão de custódia.",
    badge: "Regulada na UE — Finantsinspektsioon, Estónia",
    officialUrl: "https://lightyear.com/pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "capital-com",
    name: "Capital.com",
    category: "corretoras",
    description: "CFDs sobre índices, matérias-primas, divisas e ações.",
    badge: "Regulada na UE — CySEC, Chipre",
    officialUrl: "https://capital.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
];

export const bettingOperators: Entity[] = [
  {
    id: "betclic",
    name: "Betclic",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "betclic.pt",
    officialUrl: "https://www.betclic.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "bwin",
    name: "Bwin",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "bwin.pt",
    officialUrl: "https://www.bwin.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "esc-online",
    name: "ESC Online",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "estorilsolcasinos.pt",
    officialUrl: "https://www.estorilsolcasinos.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "casino-portugal",
    name: "Casino Portugal",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "casinoportugal.pt",
    officialUrl: "https://www.casinoportugal.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "solverde",
    name: "Casino Solverde",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "solverde.pt",
    officialUrl: "https://www.solverde.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "placard",
    name: "Placard.pt",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "placard.pt",
    officialUrl: "https://www.placard.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "betano",
    name: "Betano",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "betano.pt",
    officialUrl: "https://www.betano.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "lebull",
    name: "LeBull",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "lebull.pt",
    officialUrl: "https://www.lebull.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "goldenpark",
    name: "GoldenPark",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "goldenpark.pt",
    officialUrl: "https://www.goldenpark.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "retabet",
    name: "Retabet",
    category: "apostas",
    description: "Apostas desportivas à cota e casino no domínio licenciado .pt.",
    badge: "Licenciada SRIJ · Apostas + Casino",
    domain: "retabet.pt",
    officialUrl: "https://www.retabet.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
];

export const casinoOperators: Entity[] = [
  {
    id: "pokerstars",
    name: "PokerStars",
    category: "casino",
    description: "Póquer e casino no domínio licenciado .pt.",
    badge: "Licença SRIJ 005 · Póquer & Casino",
    domain: "pokerstars.pt",
    officialUrl: "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas/",
    affiliateUrl: "",
    ctaLabel: "Ver licença no SRIJ",
  },
  {
    id: "888",
    name: "888",
    category: "casino",
    description: "Póquer e casino no domínio licenciado .pt.",
    badge: "Licença SRIJ 016 · Póquer & Casino",
    domain: "888.pt",
    officialUrl: "https://www.888.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "nossa-aposta",
    name: "Nossa Aposta",
    category: "casino",
    description:
      "Casino no domínio licenciado .pt. A licença de apostas desportivas está temporariamente suspensa.",
    badge: "Licença SRIJ 011 · Casino",
    domain: "nossaaposta.pt",
    officialUrl: "https://www.nossaaposta.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "luckia",
    name: "Luckia",
    category: "casino",
    description:
      "Casino no domínio licenciado .pt. A licença de apostas desportivas está temporariamente suspensa.",
    badge: "Licença SRIJ 015 · Casino",
    domain: "luckia.pt",
    officialUrl: "https://www.luckia.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "versus-bet",
    name: "VS Versus Bet",
    category: "casino",
    description: "Casino no domínio licenciado .pt.",
    badge: "Licença SRIJ 023 · Casino",
    domain: "versusbet.pt",
    officialUrl: "https://www.versusbet.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "bacanaplay",
    name: "BacanaPlay",
    category: "casino",
    description: "Casino no domínio licenciado .pt.",
    badge: "Licença SRIJ 025 · Casino",
    domain: "bacanaplay.pt",
    officialUrl: "https://www.bacanaplay.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "yobingo",
    name: "YOBINGO",
    category: "casino",
    description: "Bingo e casino no domínio licenciado .pt.",
    badge: "Licenças SRIJ 031/032 · Bingo & Casino",
    domain: "yobingo.pt",
    officialUrl: "https://www.yobingo.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "vincino",
    name: "Vincino",
    category: "casino",
    description: "Casino no domínio licenciado .pt.",
    badge: "Licença SRIJ 035 · Casino",
    domain: "vincino.pt",
    officialUrl: "https://www.vincino.pt",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
];

export const tools: Entity[] = [
  {
    id: "tradingview",
    name: "TradingView",
    category: "ferramentas",
    description: "Gráficos e análise técnica para acompanhar mercados.",
    badge: "Ferramenta de análise",
    officialUrl: "https://www.tradingview.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "cmvm",
    name: "Verificar na CMVM",
    category: "ferramentas",
    description: "Entidades autorizadas e alertas ao investidor.",
    badge: "Fonte oficial · CMVM",
    officialUrl: "https://www.cmvm.pt",
    affiliateUrl: "",
    ctaLabel: "Consultar lista oficial →",
  },
  {
    id: "srij",
    name: "Verificar no SRIJ",
    category: "ferramentas",
    description: "Lista oficial de entidades licenciadas para jogo online.",
    badge: "Fonte oficial · SRIJ",
    officialUrl:
      "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    affiliateUrl: "",
    ctaLabel: "Consultar lista oficial →",
  },
];

export const allEntities: Entity[] = [
  ...brokers,
  ...bettingOperators,
  ...casinoOperators,
  ...tools,
];

export function resolveHref(entity: Entity): string {
  const candidate = entity.affiliateUrl.trim() || entity.officialUrl.trim();

  try {
    const parsed = new URL(candidate);
    const safeProtocol = parsed.protocol === "https:";
    const hasHost = parsed.hostname.length > 0;
    const hasCredentials = parsed.username.length > 0 || parsed.password.length > 0;

    if (safeProtocol && hasHost && !hasCredentials) {
      return parsed.toString();
    }
  } catch {
    // URL inválido: o botão fica inativo em vez de abrir um destino inseguro.
  }

  return "";
}

export function isAffiliateLink(entity: Entity): boolean {
  return entity.affiliateUrl.trim().length > 0;
}
