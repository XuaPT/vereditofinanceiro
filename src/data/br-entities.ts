/**
 * Links e entidades da página Brasil do Veredito Financeiro.
 *
 * Como colar um link de afiliado em segundos:
 * 1. Abra este arquivo.
 * 2. Encontre a entidade (corretora, plataforma internacional ou ferramenta).
 * 3. Cole o link aprovado no campo affiliateUrl, entre aspas.
 * 4. Salve o arquivo.
 *
 * Se affiliateUrl estiver vazio (""), o botão usa officialUrl.
 * Os links oficiais da CVM, do Banco Central e da SPA devem permanecer sem afiliação.
 *
 * Esta página não lista casas de apostas enquanto a MP 1.394/2026 estiver em vigor.
 */

export type CategoryId = "corretoras" | "internacionais" | "ferramentas";

export type Entity = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  badge: string;
  domain?: string;
  officialUrl: string;
  affiliateUrl?: string;
  ctaLabel: string;
};

export const brokers: Entity[] = [
  {
    id: "xp",
    name: "XP Investimentos",
    category: "corretoras",
    description: "Ações, fundos, renda fixa e outros investimentos no mercado brasileiro.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.xpi.com.br",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "btg",
    name: "BTG Pactual",
    category: "corretoras",
    description: "Banco e plataforma de investimentos para pessoa física e empresas.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.btgpactual.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "rico",
    name: "Rico",
    category: "corretoras",
    description: "Corretora do grupo XP para investir em ações, fundos e renda fixa.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.rico.com.vc",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "clear",
    name: "Clear Corretora",
    category: "corretoras",
    description: "Corretora voltada a renda variável, com home broker e ferramentas de trading.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.clear.com.br",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "nubank",
    name: "NuInvest / Nubank",
    category: "corretoras",
    description: "Investimentos pelo app do Nubank, incluindo a antiga NuInvest.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://nubank.com.br",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "inter",
    name: "Inter Invest",
    category: "corretoras",
    description: "Investimentos no Brasil e no exterior pelo Banco Inter.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://inter.co",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "toro",
    name: "Toro Investimentos",
    category: "corretoras",
    description: "Corretora para ações, FIIs, renda fixa e outros produtos da B3.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.toroinvestimentos.com.br",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "agora",
    name: "Ágora Investimentos",
    category: "corretoras",
    description: "Corretora do Bradesco para renda variável, fundos e renda fixa.",
    badge: "Regulada no Brasil · CVM / B3",
    officialUrl: "https://www.agorainvestimentos.com.br",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
];

export const international: Entity[] = [
  {
    id: "interactive-brokers",
    name: "Interactive Brokers",
    category: "internacionais",
    description: "Ações, ETFs, opções e futuros em mercados internacionais.",
    badge: "Corretora internacional",
    officialUrl: "https://www.interactivebrokers.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "avenue",
    name: "Avenue",
    category: "internacionais",
    description: "Conta internacional e acesso a ações e ETFs no exterior.",
    badge: "Acesso a ativos no exterior",
    officialUrl: "https://avenue.us",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "nomad",
    name: "Nomad",
    category: "internacionais",
    description: "Conta internacional e acesso a investimentos no exterior.",
    badge: "Acesso a ativos no exterior",
    officialUrl: "https://www.nomadglobal.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "wise",
    name: "Wise",
    category: "internacionais",
    description: "Conta internacional e transferências em várias moedas.",
    badge: "Conta internacional · Banco Central",
    officialUrl: "https://wise.com/br",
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
    officialUrl: "https://br.tradingview.com",
    affiliateUrl: "",
    ctaLabel: "Abrir site oficial →",
  },
  {
    id: "cvm",
    name: "Consulta CVM",
    category: "ferramentas",
    description: "Cadastro Geral de Regulados: confirme se a instituição está registrada.",
    badge: "Fonte oficial · CVM",
    officialUrl: "https://sistemas.cvm.gov.br/?CadGeral",
    affiliateUrl: "",
    ctaLabel: "Consultar cadastro oficial →",
  },
  {
    id: "bcb",
    name: "Banco Central do Brasil",
    category: "ferramentas",
    description: "Busca de instituições autorizadas, reguladas ou supervisionadas pelo BC.",
    badge: "Fonte oficial · Banco Central",
    officialUrl: "https://www.bcb.gov.br/meubc/encontreinstituicao",
    affiliateUrl: "",
    ctaLabel: "Consultar instituições →",
  },
  {
    id: "spa",
    name: "SPA / Ministério da Fazenda",
    category: "ferramentas",
    description:
      "Página oficial da Secretaria de Prêmios e Apostas sobre as regras vigentes de apostas.",
    badge: "Fonte oficial · SPA",
    officialUrl:
      "https://www.gov.br/fazenda/pt-br/composicao/orgaos/secretaria-de-premios-e-apostas",
    affiliateUrl: "",
    ctaLabel: "Consultar página oficial →",
  },
];

export const allEntities: Entity[] = [...brokers, ...international, ...tools];

export function resolveHref(entity: Entity): string {
  const candidate = (entity.affiliateUrl ?? "").trim() || entity.officialUrl.trim();

  try {
    const parsed = new URL(candidate);
    const safeProtocol = parsed.protocol === "https:";
    const hasHost = parsed.hostname.length > 0;
    const hasCredentials = parsed.username.length > 0 || parsed.password.length > 0;

    if (safeProtocol && hasHost && !hasCredentials) {
      return parsed.toString();
    }
  } catch {
    // URL inválida: o botão fica inativo em vez de abrir um destino inseguro.
  }

  return "";
}

export function isAffiliateLink(entity: Entity): boolean {
  return (entity.affiliateUrl ?? "").trim().length > 0;
}
