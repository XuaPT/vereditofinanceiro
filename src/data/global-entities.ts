/**
 * Links and entities for the English global page.
 *
 * To add an affiliate link:
 * 1. Open this file.
 * 2. Find the entity.
 * 3. Paste the approved link in affiliateUrl, between quotes.
 * 4. Save.
 *
 * If affiliateUrl is empty (""), the button uses officialUrl.
 * Official regulator registers must stay unaffiliated.
 *
 * Brazil betting links are omitted while MP 1.394/2026 is in force.
 */

export type CategoryId = "finance" | "betting" | "tools";

export type Entity = {
  id: string;
  name: string;
  category: CategoryId;
  region: string;
  description: string;
  badge: string;
  domain?: string;
  officialUrl: string;
  affiliateUrl: string;
  registerUrl?: string;
  registerLabel?: string;
  ctaLabel: string;
  note?: string;
};

export const financeRegions = [
  {
    id: "eu",
    title: "EU / EEA",
    intro:
      "Investment firms authorised in the EU/EEA. Confirm the current record on the ESMA register and the relevant national regulator.",
  },
  {
    id: "uk",
    title: "United Kingdom",
    intro:
      "Firms authorised by the Financial Conduct Authority. Confirm the firm on the FCA Financial Services Register.",
  },
  {
    id: "us",
    title: "United States",
    intro:
      "Broker-dealers registered with the SEC and FINRA. Confirm the firm on FINRA BrokerCheck.",
  },
  {
    id: "au",
    title: "Australia",
    intro:
      "Australian financial services licensees. Confirm the AFS licence on the ASIC professional registers.",
  },
  {
    id: "sg",
    title: "Singapore",
    intro:
      "Capital markets services licensees. Confirm the firm on the MAS Financial Institutions Directory.",
  },
  {
    id: "hk",
    title: "Hong Kong",
    intro:
      "Licensed corporations. Confirm the firm on the SFC Public Register of Licensed Persons.",
  },
  {
    id: "ca",
    title: "Canada",
    intro:
      "Investment dealers overseen by CIRO. Confirm the firm or advisor on the CIRO Advisor Report search.",
  },
] as const;

export const bettingRegions = [
  {
    id: "uk",
    title: "United Kingdom",
    intro:
      "Remote gambling in Great Britain requires a UK Gambling Commission licence. Age 18+.",
    age: "18+",
  },
  {
    id: "mt",
    title: "Malta",
    intro:
      "The Malta Gaming Authority licenses B2C operators. An MGA licence does not by itself authorise play in every other country. Check the law where you live. Age 18+.",
    age: "18+",
  },
  {
    id: "pt",
    title: "Portugal",
    intro:
      "Online gambling in Portugal is limited to operators licensed by the SRIJ on .pt domains. Age 18+.",
    age: "18+",
  },
  {
    id: "es",
    title: "Spain",
    intro:
      "Online gambling in Spain requires a DGOJ licence and an authorised .es domain. Age 18+.",
    age: "18+",
  },
  {
    id: "it",
    title: "Italy",
    intro:
      "Remote gambling in Italy requires an ADM concession. Age 18+.",
    age: "18+",
  },
  {
    id: "se",
    title: "Sweden",
    intro:
      "Online gambling and betting in Sweden require a Spelinspektionen licence. Age 18+.",
    age: "18+",
  },
  {
    id: "dk",
    title: "Denmark",
    intro:
      "Online casino and betting in Denmark require a Spillemyndigheden licence. Age 18+.",
    age: "18+",
  },
  {
    id: "on",
    title: "Ontario",
    intro:
      "Regulated iGaming in Ontario is limited to operators contracted by iGaming Ontario and registered with the AGCO. Players must be physically in Ontario. Age 19+.",
    age: "19+",
  },
  {
    id: "us",
    title: "United States",
    intro:
      "Sports betting and online casino are legal only in some states, under state regulators. There is no single federal licence for consumer sportsbooks. Age is 21+ in several states, including Pennsylvania.",
    age: "21+ in several states",
  },
] as const;

export const finance: Entity[] = [
  {
    id: "ibkr-eu",
    name: "Interactive Brokers",
    category: "finance",
    region: "eu",
    description:
      "Stocks, ETFs, options and futures. EU/EEA accounts are carried by Interactive Brokers Ireland Limited, regulated by the Central Bank of Ireland.",
    badge: "EU/EEA · Central Bank of Ireland",
    officialUrl: "https://www.interactivebrokers.ie",
    affiliateUrl: "",
    registerUrl: "https://registers.esma.europa.eu/publication/searchRegister?core=esma_registers_upreg",
    registerLabel: "Check ESMA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "etoro-eu",
    name: "eToro",
    category: "finance",
    region: "eu",
    description:
      "Multi-asset investing. EU/EEA clients are served by eToro (Europe) Ltd, authorised by CySEC under licence 109/10.",
    badge: "EU/EEA · CySEC 109/10",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    registerUrl: "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/37683/",
    registerLabel: "Check CySEC register",
    ctaLabel: "Open official site →",
  },
  {
    id: "trading212-eu",
    name: "Trading 212",
    category: "finance",
    region: "eu",
    description:
      "Stocks, ETFs and CFDs. EU clients are served by Trading 212 EU GmbH (BaFin 10109603) and Trading 212 Markets Ltd (CySEC 398/21).",
    badge: "EU/EEA · BaFin / CySEC",
    officialUrl: "https://www.trading212.com",
    affiliateUrl: "",
    registerUrl: "https://portal.mvp.bafin.de/database/InstInfo/sucheForm.do",
    registerLabel: "Check BaFin database",
    ctaLabel: "Open official site →",
  },
  {
    id: "xtb-eu",
    name: "XTB",
    category: "finance",
    region: "eu",
    description:
      "Stocks, ETFs and CFDs. XTB S.A. is supervised by the Polish KNF, with EU branches, and XTB Limited (Cyprus) holds CySEC licence 169/12.",
    badge: "EU/EEA · KNF / CySEC 169/12",
    officialUrl: "https://www.xtb.com",
    affiliateUrl: "",
    registerUrl: "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/",
    registerLabel: "Check CySEC register",
    ctaLabel: "Open official site →",
  },
  {
    id: "capital-eu",
    name: "Capital.com",
    category: "finance",
    region: "eu",
    description:
      "CFDs and, for some EU clients, stocks and ETFs. EU accounts are with CySEC-authorised Capital Com SV Investments Limited (319/17) or Capital Com Group Ltd (463/25).",
    badge: "EU/EEA · CySEC 319/17 / 463/25",
    officialUrl: "https://capital.com",
    affiliateUrl: "",
    registerUrl: "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/",
    registerLabel: "Check CySEC register",
    ctaLabel: "Open official site →",
  },
  {
    id: "saxo-eu",
    name: "Saxo",
    category: "finance",
    region: "eu",
    description:
      "Bank and broker. Saxo Bank A/S is a Danish credit institution supervised by the Danish Financial Supervisory Authority, licence 1149.",
    badge: "EU/EEA · Danish FSA 1149",
    officialUrl: "https://www.home.saxo",
    affiliateUrl: "",
    registerUrl: "https://registers.esma.europa.eu/publication/searchRegister?core=esma_registers_upreg",
    registerLabel: "Check ESMA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "lightyear-eu",
    name: "Lightyear",
    category: "finance",
    region: "eu",
    description:
      "Stocks and ETFs. EU/EEA service is provided by Lightyear Europe AS, authorised by Estonia’s Finantsinspektsioon under licence 4.1-1/31. Availability is limited to listed EU/EEA countries.",
    badge: "EU/EEA · Finantsinspektsioon 4.1-1/31",
    officialUrl: "https://lightyear.com",
    affiliateUrl: "",
    registerUrl:
      "https://subjektid.fi.ee/view/14284/LICENCED_INVESTMENT_FIRMS_IN_ESTONIA?lang=en",
    registerLabel: "Check Finantsinspektsioon register",
    ctaLabel: "Open official site →",
  },
  {
    id: "degiro-eu",
    name: "DEGIRO",
    category: "finance",
    region: "eu",
    description:
      "Stocks and ETFs. DEGIRO is the Dutch branch of flatexDEGIRO Bank SE, supervised by BaFin, with AFM and DNB supervision of the Dutch branch.",
    badge: "EU/EEA · BaFin / AFM",
    officialUrl: "https://www.degiro.com",
    affiliateUrl: "",
    registerUrl: "https://www.afm.nl/en/sector/registers/vergunningenregisters",
    registerLabel: "Check AFM registers",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-uk",
    name: "Interactive Brokers",
    category: "finance",
    region: "uk",
    description:
      "UK clients are served by Interactive Brokers (U.K.) Limited, authorised by the FCA, FRN 208159.",
    badge: "UK · FCA FRN 208159",
    officialUrl: "https://www.interactivebrokers.co.uk",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "etoro-uk",
    name: "eToro",
    category: "finance",
    region: "uk",
    description:
      "UK investment services are provided by eToro (UK) Ltd, authorised by the FCA, FRN 583263.",
    badge: "UK · FCA FRN 583263",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "trading212-uk",
    name: "Trading 212",
    category: "finance",
    region: "uk",
    description:
      "UK clients are served by Trading 212 UK Ltd, authorised by the FCA, FRN 609146.",
    badge: "UK · FCA FRN 609146",
    officialUrl: "https://www.trading212.com",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/firm?id=001b000000NMi1QAAT",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "xtb-uk",
    name: "XTB",
    category: "finance",
    region: "uk",
    description:
      "UK residents are onboarded by XTB Limited, authorised by the FCA, FRN 522157.",
    badge: "UK · FCA FRN 522157",
    officialUrl: "https://www.xtb.com/en",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "capital-uk",
    name: "Capital.com",
    category: "finance",
    region: "uk",
    description:
      "UK clients are served by Capital Com (UK) Limited, authorised by the FCA, FRN 793714.",
    badge: "UK · FCA FRN 793714",
    officialUrl: "https://capital.com",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "saxo-uk",
    name: "Saxo",
    category: "finance",
    region: "uk",
    description:
      "UK clients are served by Saxo Capital Markets UK Ltd, regulated by the FCA, FRN 551422.",
    badge: "UK · FCA FRN 551422",
    officialUrl: "https://www.home.saxo",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "lightyear-uk",
    name: "Lightyear",
    category: "finance",
    region: "uk",
    description:
      "UK clients are served by Lightyear U.K. Ltd, authorised by the FCA, FRN 987226.",
    badge: "UK · FCA FRN 987226",
    officialUrl: "https://lightyear.com",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-us",
    name: "Interactive Brokers",
    category: "finance",
    region: "us",
    description:
      "US accounts are carried by Interactive Brokers LLC, a FINRA member regulated by the SEC and CFTC.",
    badge: "USA · SEC / FINRA",
    officialUrl: "https://www.interactivebrokers.com",
    affiliateUrl: "",
    registerUrl: "https://brokercheck.finra.org/",
    registerLabel: "Check FINRA BrokerCheck",
    ctaLabel: "Open official site →",
  },
  {
    id: "etoro-us",
    name: "eToro",
    category: "finance",
    region: "us",
    description:
      "US brokerage services are provided by eToro USA Securities Inc., SEC #8-70212 and FINRA CRD #298361.",
    badge: "USA · SEC / FINRA CRD 298361",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    registerUrl: "https://brokercheck.finra.org/",
    registerLabel: "Check FINRA BrokerCheck",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-au",
    name: "Interactive Brokers",
    category: "finance",
    region: "au",
    description:
      "Australian clients are served by Interactive Brokers Australia Pty Ltd, ASIC AFSL 453554.",
    badge: "Australia · ASIC AFSL 453554",
    officialUrl: "https://www.interactivebrokers.com.au",
    affiliateUrl: "",
    registerUrl:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    registerLabel: "Check ASIC registers",
    ctaLabel: "Open official site →",
  },
  {
    id: "etoro-au",
    name: "eToro",
    category: "finance",
    region: "au",
    description:
      "Australian clients are served by eToro AUS Capital Limited, ASIC AFSL 491139.",
    badge: "Australia · ASIC AFSL 491139",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    registerUrl:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    registerLabel: "Check ASIC registers",
    ctaLabel: "Open official site →",
  },
  {
    id: "trading212-au",
    name: "Trading 212",
    category: "finance",
    region: "au",
    description:
      "Australian clients are served by Trading 212 AU Pty Ltd, ASIC AFSL 541122.",
    badge: "Australia · ASIC AFSL 541122",
    officialUrl: "https://www.trading212.com",
    affiliateUrl: "",
    registerUrl:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    registerLabel: "Check ASIC registers",
    ctaLabel: "Open official site →",
  },
  {
    id: "capital-au",
    name: "Capital.com",
    category: "finance",
    region: "au",
    description:
      "Australian clients are served by Capital Com Australia Pty Ltd, ASIC AFSL 513393.",
    badge: "Australia · ASIC AFSL 513393",
    officialUrl: "https://capital.com",
    affiliateUrl: "",
    registerUrl:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    registerLabel: "Check ASIC registers",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-sg",
    name: "Interactive Brokers",
    category: "finance",
    region: "sg",
    description:
      "Singapore clients are served by Interactive Brokers Singapore Pte. Ltd., MAS licence CMS100917.",
    badge: "Singapore · MAS CMS100917",
    officialUrl: "https://www.interactivebrokers.com.sg",
    affiliateUrl: "",
    registerUrl: "https://eservices.mas.gov.sg/fid",
    registerLabel: "Check MAS directory",
    ctaLabel: "Open official site →",
  },
  {
    id: "etoro-sg",
    name: "eToro",
    category: "finance",
    region: "sg",
    description:
      "Singapore clients are served by eToro Singapore Pte. Ltd., MAS CMS licence CMS101824.",
    badge: "Singapore · MAS CMS101824",
    officialUrl: "https://www.etoro.com",
    affiliateUrl: "",
    registerUrl:
      "https://eservices.mas.gov.sg/fid/institution/detail/246773-ETORO-SINGAPORE-PTE-LTD",
    registerLabel: "Check MAS directory",
    ctaLabel: "Open official site →",
  },
  {
    id: "saxo-sg",
    name: "Saxo",
    category: "finance",
    region: "sg",
    description:
      "Singapore clients are served by Saxo Capital Markets Pte Ltd, a MAS capital markets services licensee.",
    badge: "Singapore · MAS",
    officialUrl: "https://www.home.saxo",
    affiliateUrl: "",
    registerUrl: "https://eservices.mas.gov.sg/fid",
    registerLabel: "Check MAS directory",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-hk",
    name: "Interactive Brokers",
    category: "finance",
    region: "hk",
    description:
      "Hong Kong clients are served by Interactive Brokers Hong Kong Limited, regulated by the SFC.",
    badge: "Hong Kong · SFC",
    officialUrl: "https://www.interactivebrokers.com.hk",
    affiliateUrl: "",
    registerUrl: "https://apps.sfc.hk/publicregWeb/searchByName",
    registerLabel: "Check SFC register",
    ctaLabel: "Open official site →",
  },
  {
    id: "ibkr-ca",
    name: "Interactive Brokers",
    category: "finance",
    region: "ca",
    description:
      "Canadian clients are served by Interactive Brokers Canada Inc., a CIRO member and CIPF member.",
    badge: "Canada · CIRO",
    officialUrl: "https://www.interactivebrokers.ca",
    affiliateUrl: "",
    registerUrl: "https://www.ciro.ca/advisor-report-search",
    registerLabel: "Check CIRO Advisor Report",
    ctaLabel: "Open official site →",
  },
];

function betting(
  id: string,
  name: string,
  region: string,
  description: string,
  badge: string,
  officialUrl: string,
  domain?: string,
): Entity {
  return {
    id,
    name,
    category: "betting",
    region,
    description,
    badge,
    domain,
    officialUrl,
    affiliateUrl: "",
    ctaLabel: "Open official site →",
  };
}

export const bettingOperators: Entity[] = [
  betting("uk-bet365", "bet365", "uk", "Sports betting and casino on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.bet365.com", "bet365.com"),
  betting("uk-williamhill", "William Hill", "uk", "Sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.williamhill.com", "williamhill.com"),
  betting("uk-betfair", "Betfair", "uk", "Betting exchange and sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.betfair.com", "betfair.com"),
  betting("uk-paddypower", "Paddy Power", "uk", "Sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.paddypower.com", "paddypower.com"),
  betting("uk-ladbrokes", "Ladbrokes", "uk", "Sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.ladbrokes.com", "ladbrokes.com"),
  betting("uk-skybet", "Sky Bet", "uk", "Sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.skybet.com", "skybet.com"),
  betting("uk-unibet", "Unibet", "uk", "Sports betting and casino on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.unibet.co.uk", "unibet.co.uk"),
  betting("uk-888", "888", "uk", "Casino and sports betting on a UKGC-licensed remote operation.", "UKGC · Active", "https://www.888.com", "888casino.com"),
  betting("mt-leovegas", "LeoVegas", "mt", "Casino and betting under LeoVegas Gaming plc, MGA B2C licence MGA/CRP/237/2013.", "MGA · Licensed", "https://www.leovegas.com", "leovegas.com"),
  {
    ...betting("mt-betsson", "Betsson", "mt", "Casino and betting under an MGA B2C licence. The MGA seal lists betsson.com.", "MGA · Licensed", "https://www.betsson.com", "betsson.com"),
    note: "May be unavailable from some countries.",
  },
  betting("mt-tipico", "Tipico", "mt", "Betting and casino under Tipico MGA B2C licences.", "MGA · Licensed", "https://www.tipico.com", "tipico.com"),
  betting("pt-betclic", "Betclic", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.betclic.pt", "betclic.pt"),
  betting("pt-bwin", "Bwin", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.bwin.pt", "bwin.pt"),
  betting("pt-esc", "ESC Online", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.estorilsolcasinos.pt", "estorilsolcasinos.pt"),
  betting("pt-casinoportugal", "Casino Portugal", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.casinoportugal.pt", "casinoportugal.pt"),
  betting("pt-solverde", "Casino Solverde", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.solverde.pt", "solverde.pt"),
  betting("pt-placard", "Placard.pt", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.placard.pt", "placard.pt"),
  betting("pt-betano", "Betano", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.betano.pt", "betano.pt"),
  betting("pt-lebull", "LeBull", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.lebull.pt", "lebull.pt"),
  betting("pt-goldenpark", "GoldenPark", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.goldenpark.pt", "goldenpark.pt"),
  betting("pt-retabet", "Retabet", "pt", "Sports betting and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.retabet.pt", "retabet.pt"),
  {
    ...betting("pt-pokerstars", "PokerStars", "pt", "Poker and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas/", "pokerstars.pt"),
    ctaLabel: "Check licence at SRIJ",
  },
  betting("pt-888", "888", "pt", "Poker and casino on the SRIJ-licensed .pt domain.", "SRIJ · Licensed", "https://www.888.pt", "888.pt"),
  betting("pt-nossa", "Nossa Aposta", "pt", "Casino on the SRIJ-licensed .pt domain. The sports-betting licence is temporarily suspended.", "SRIJ · Casino", "https://www.nossaaposta.pt", "nossaaposta.pt"),
  betting("pt-luckia", "Luckia", "pt", "Casino on the SRIJ-licensed .pt domain. The sports-betting licence is temporarily suspended.", "SRIJ · Casino", "https://www.luckia.pt", "luckia.pt"),
  betting("pt-versus", "VS Versus Bet", "pt", "Casino on the SRIJ-licensed .pt domain.", "SRIJ · Casino", "https://www.versusbet.pt", "versusbet.pt"),
  betting("pt-bacana", "BacanaPlay", "pt", "Casino on the SRIJ-licensed .pt domain.", "SRIJ · Casino", "https://www.bacanaplay.pt", "bacanaplay.pt"),
  betting("pt-yobingo", "YOBINGO", "pt", "Bingo and casino on the SRIJ-licensed .pt domain.", "SRIJ · Bingo & casino", "https://www.yobingo.pt", "yobingo.pt"),
  betting("pt-vincino", "Vincino", "pt", "Casino on the SRIJ-licensed .pt domain.", "SRIJ · Casino", "https://www.vincino.pt", "vincino.pt"),
  betting("es-888", "888", "es", "Casino, poker and sports betting on DGOJ-authorised .es domains.", "DGOJ · Licensed", "https://www.888.es", "888.es"),
  betting("es-betfair", "Betfair", "es", "Sports betting on the DGOJ-authorised domain betfair.es.", "DGOJ · Licensed", "https://www.betfair.es", "betfair.es"),
  {
    ...betting("es-betway", "Betway", "es", "Sports betting and casino on the DGOJ-authorised domain betway.es.", "DGOJ · Licensed", "https://www.ordenaciondeljuego.es/", "betway.es"),
    ctaLabel: "Check licence at DGOJ",
  },
  betting("es-codere", "Codere", "es", "Sports betting and casino on DGOJ-authorised .es domains.", "DGOJ · Licensed", "https://www.codere.es", "codere.es"),
  betting("es-sportium", "Sportium", "es", "Sports betting on the DGOJ-authorised domain sportium.es.", "DGOJ · Licensed", "https://www.sportium.es", "sportium.es"),
  betting("es-bet365", "bet365", "es", "Sports betting on the DGOJ-authorised domain bet365.es.", "DGOJ · Licensed", "https://www.bet365.es", "bet365.es"),
  betting("it-sisal", "Sisal", "it", "Remote gambling under ADM concession 16020.", "ADM · 16020", "https://www.sisal.it", "sisal.it"),
  betting("it-snai", "SNAI", "it", "Remote gambling under ADM concession 16032.", "ADM · 16032", "https://www.snai.it", "snai.it"),
  betting("it-888", "888", "it", "Casino under ADM concession 16045.", "ADM · 16045", "https://www.888casino.it", "888casino.it"),
  betting("it-williamhill", "William Hill", "it", "Remote gambling under ADM concession 16044.", "ADM · 16044", "https://www.williamhill.it", "williamhill.it"),
  betting("it-pokerstars", "PokerStars", "it", "Poker and casino under ADM concession 16023.", "ADM · 16023", "https://www.pokerstars.it", "pokerstars.it"),
  betting("se-unibet", "Unibet", "se", "Online casino and betting under an active Spelinspektionen licence for unibet.se.", "Spelinspektionen · Active", "https://www.unibet.se", "unibet.se"),
  {
    ...betting("se-betsson", "Betsson", "se", "Online casino and betting under an active Spelinspektionen licence held by Spin Nordic Ltd for betsson.com/sv.", "Spelinspektionen · Active", "https://www.betsson.com/sv", "betsson.com/sv"),
    note: "May be unavailable from some countries.",
  },
  betting("se-leovegas", "LeoVegas", "se", "Online casino and betting under an active Spelinspektionen licence for leovegas.com.", "Spelinspektionen · Active", "https://www.leovegas.com", "leovegas.com"),
  betting("se-atg", "ATG", "se", "Online betting under an active Spelinspektionen licence for atg.se.", "Spelinspektionen · Active", "https://www.atg.se", "atg.se"),
  betting("dk-888", "888", "dk", "Online casino and betting on Spillemyndigheden-licensed .dk domains.", "Spillemyndigheden · Licensed", "https://www.888.dk", "888.dk"),
  betting("dk-betfair", "Betfair", "dk", "Online casino and betting on the Spillemyndigheden-licensed domain betfair.dk.", "Spillemyndigheden · Licensed", "https://www.betfair.dk", "betfair.dk"),
  betting("on-bet365", "bet365", "on", "Casino and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.bet365.com", "bet365"),
  betting("on-betmgm", "BetMGM", "on", "Casino, poker and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.betmgm.com", "betmgm"),
  betting("on-fanduel", "FanDuel", "on", "Casino, poker and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.fanduel.com", "fanduel"),
  betting("on-draftkings", "DraftKings", "on", "Casino and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.draftkings.com", "draftkings"),
  betting("on-betano", "Betano", "on", "Casino and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.betano.com", "betano"),
  betting("on-888", "888", "on", "Casino, poker and sports betting listed by iGaming Ontario.", "iGaming Ontario · Regulated", "https://www.888.com", "888"),
  betting("us-pa-fanduel", "FanDuel", "us", "Listed by the Pennsylvania Gaming Control Board as an online sports-wagering operator. Legal only where the player is located in a licensed state.", "PGCB · Pennsylvania", "https://www.fanduel.com"),
  betting("us-pa-draftkings", "DraftKings", "us", "Listed by the Pennsylvania Gaming Control Board as an online sports-wagering operator. Legal only where the player is located in a licensed state.", "PGCB · Pennsylvania", "https://www.draftkings.com"),
  betting("us-pa-betmgm", "BetMGM", "us", "Listed by the Pennsylvania Gaming Control Board as an online sports-wagering operator. Legal only where the player is located in a licensed state.", "PGCB · Pennsylvania", "https://www.betmgm.com"),
  betting("us-pa-betrivers", "BetRivers", "us", "Listed by the Pennsylvania Gaming Control Board as an online sports-wagering operator. Legal only where the player is located in a licensed state.", "PGCB · Pennsylvania", "https://www.betrivers.com"),
  betting("us-pa-bet365", "bet365", "us", "Listed by the Pennsylvania Gaming Control Board as an online sports-wagering operator. Legal only where the player is located in a licensed state.", "PGCB · Pennsylvania", "https://www.bet365.com"),
];

export const tools: Entity[] = [
  {
    id: "tradingview",
    name: "TradingView",
    category: "tools",
    region: "global",
    description: "Charts and technical analysis for following markets.",
    badge: "Analysis tool",
    officialUrl: "https://www.tradingview.com",
    affiliateUrl: "https://www.tradingview.com/?aff_id=1178791",
    ctaLabel: "Open TradingView →",
  },
  {
    id: "wise",
    name: "Wise",
    category: "tools",
    region: "global",
    description:
      "International account and multi-currency transfers. Wise Payments Limited is an FCA-authorised electronic money institution, FRN 900507.",
    badge: "Payments · FCA FRN 900507",
    officialUrl: "https://wise.com",
    affiliateUrl: "",
    registerUrl: "https://register.fca.org.uk/s/",
    registerLabel: "Check FCA register",
    ctaLabel: "Open official site →",
  },
  {
    id: "esma",
    name: "ESMA registers",
    category: "tools",
    region: "eu",
    description: "EU register of authorised investment firms.",
    badge: "Official source · ESMA",
    officialUrl: "https://registers.esma.europa.eu/publication/searchRegister?core=esma_registers_upreg",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "cysec",
    name: "CySEC investment firms",
    category: "tools",
    region: "eu",
    description: "Cypriot investment firms authorised by CySEC.",
    badge: "Official source · CySEC",
    officialUrl: "https://www.cysec.gov.cy/en-GB/entities/investment-firms/cypriot/",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "bafin",
    name: "BaFin company database",
    category: "tools",
    region: "eu",
    description: "German company database used to check BaFin-supervised firms.",
    badge: "Official source · BaFin",
    officialUrl: "https://portal.mvp.bafin.de/database/InstInfo/sucheForm.do",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "amf",
    name: "AMF",
    category: "tools",
    region: "eu",
    description: "French financial markets regulator.",
    badge: "Official source · AMF",
    officialUrl: "https://www.amf-france.org/en",
    affiliateUrl: "",
    ctaLabel: "Open official site →",
  },
  {
    id: "consob",
    name: "CONSOB intermediaries",
    category: "tools",
    region: "eu",
    description: "Italian register information for investment intermediaries.",
    badge: "Official source · CONSOB",
    officialUrl: "https://www.consob.it/web/consob/intermediaries",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "cmvm",
    name: "CMVM",
    category: "tools",
    region: "eu",
    description: "Portuguese securities regulator and investor alerts.",
    badge: "Official source · CMVM",
    officialUrl: "https://www.cmvm.pt",
    affiliateUrl: "",
    ctaLabel: "Open official site →",
  },
  {
    id: "fca",
    name: "FCA Financial Services Register",
    category: "tools",
    region: "uk",
    description: "UK register of authorised firms and individuals.",
    badge: "Official source · FCA",
    officialUrl: "https://register.fca.org.uk/s/",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "brokercheck",
    name: "FINRA BrokerCheck",
    category: "tools",
    region: "us",
    description: "US broker-dealer and broker records, including SEC registration details.",
    badge: "Official source · FINRA / SEC",
    officialUrl: "https://brokercheck.finra.org/",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "asic",
    name: "ASIC professional registers",
    category: "tools",
    region: "au",
    description: "Search Australian financial services licensees.",
    badge: "Official source · ASIC",
    officialUrl:
      "https://www.asic.gov.au/online-services/search-asic-registers/professional-registers-search",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "mas",
    name: "MAS Financial Institutions Directory",
    category: "tools",
    region: "sg",
    description: "Singapore directory of licensed financial institutions.",
    badge: "Official source · MAS",
    officialUrl: "https://eservices.mas.gov.sg/fid",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "sfc",
    name: "SFC public register",
    category: "tools",
    region: "hk",
    description: "Hong Kong register of licensed corporations and individuals.",
    badge: "Official source · SFC",
    officialUrl: "https://apps.sfc.hk/publicregWeb/searchByName",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "ciro",
    name: "CIRO Advisor Report",
    category: "tools",
    region: "ca",
    description: "Canadian search for CIRO-regulated advisors and firms.",
    badge: "Official source · CIRO",
    officialUrl: "https://www.ciro.ca/advisor-report-search",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "ukgc",
    name: "UK Gambling Commission register",
    category: "tools",
    region: "uk",
    description: "Public register of licensed gambling businesses in Great Britain.",
    badge: "Official source · UKGC",
    officialUrl: "https://www.gamblingcommission.gov.uk/public-register/businesses",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "mga",
    name: "MGA licensee register",
    category: "tools",
    region: "mt",
    description: "Malta Gaming Authority register of B2C and B2B licensees.",
    badge: "Official source · MGA",
    officialUrl: "https://mgalicenseeregister.mga.org.mt/",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "srij",
    name: "SRIJ licensed operators",
    category: "tools",
    region: "pt",
    description: "Official list of online gambling operators licensed in Portugal.",
    badge: "Official source · SRIJ",
    officialUrl:
      "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "dgoj",
    name: "DGOJ licensed operators",
    category: "tools",
    region: "es",
    description: "Spanish register of licensed online gambling operators.",
    badge: "Official source · DGOJ",
    officialUrl: "https://www.ordenacionjuego.es/operadores-juego/operadores-licencia/operadores",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "adm",
    name: "ADM remote gambling concessions",
    category: "tools",
    region: "it",
    description: "Italian list of authorised remote gambling concessionaires.",
    badge: "Official source · ADM",
    officialUrl:
      "https://www.adm.gov.it/portale/monopoli/giochi/gioco_distanza/gioco_dist_concessionari",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "spelinspektionen",
    name: "Spelinspektionen licence register",
    category: "tools",
    region: "se",
    description: "Swedish register of gambling licence holders.",
    badge: "Official source · Spelinspektionen",
    officialUrl: "https://www.spelinspektionen.se/licens-o-tillstand/licensregister/",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "spillemyndigheden",
    name: "Spillemyndigheden licensed operators",
    category: "tools",
    region: "dk",
    description: "Danish list of licensed gambling operators.",
    badge: "Official source · Spillemyndigheden",
    officialUrl: "https://spillemyndigheden.dk/en-us/licensed-gambling-operators",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "igo",
    name: "iGaming Ontario operators",
    category: "tools",
    region: "on",
    description: "Directory of regulated iGaming sites in Ontario.",
    badge: "Official source · iGaming Ontario",
    officialUrl: "https://www.igamingontario.ca/en/operator/operators",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "agco",
    name: "AGCO internet gaming operators",
    category: "tools",
    region: "on",
    description: "AGCO page pointing to the Ontario registered operator directory.",
    badge: "Official source · AGCO",
    officialUrl:
      "https://www.agco.ca/en/lottery-and-gaming/list-registered-internet-gaming-operators",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "pgcb",
    name: "Pennsylvania licensed operators",
    category: "tools",
    region: "us",
    description: "Pennsylvania Gaming Control Board list of online sports-wagering operators.",
    badge: "Official source · PGCB",
    officialUrl: "https://gamingcontrolboard.pa.gov/online-sports-wagering-licensed-operators",
    affiliateUrl: "",
    ctaLabel: "Open official register →",
  },
  {
    id: "njdge",
    name: "New Jersey Division of Gaming Enforcement",
    category: "tools",
    region: "us",
    description: "New Jersey state regulator for casino and online sports wagering.",
    badge: "Official source · NJ DGE",
    officialUrl:
      "https://www.njoag.gov/about/divisions-and-offices/division-of-gaming-enforcement-home/",
    affiliateUrl: "",
    ctaLabel: "Open official site →",
  },
];

export const allEntities: Entity[] = [...finance, ...bettingOperators, ...tools];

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
    // Invalid URL: keep the button inactive rather than opening an unsafe destination.
  }

  return "";
}

export function isAffiliateLink(entity: Entity): boolean {
  return entity.affiliateUrl.trim().length > 0;
}
