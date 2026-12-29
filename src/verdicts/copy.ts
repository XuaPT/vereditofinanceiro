import type { VerdictCategory, VerdictLocale } from "../data/verdicts";

export const verdictCopy = {
  pt: {
    skip: "Saltar para o conteúdo",
    nav: "Vereditos",
    indexTitle: "Vereditos",
    indexLead:
      "Análises públicas com Índice de Transparência. O conteúdo é factual e informativo.",
    all: "Ver todos os vereditos",
    latest: "Últimos vereditos",
    latestLead: "As análises mais recentes publicadas nesta versão do site.",
    category: {
      apostas: "Apostas",
      trading: "Trading/Finanças",
    } satisfies Record<VerdictCategory, string>,
    indexName: "Índice de Transparência",
    sources: "Fontes",
    sourcesFromSlides: "Fontes citadas nos slides",
    lastCheck: "Última verificação: 29/12/2026",
    replyTitle: "Direito de resposta e correções",
    reply:
      "Direito de resposta e correções: se for visado ou encontrar um erro, escreva para vereditofinanceiro@gmail.com e corrigimos ou publicamos a sua posição.",
    responsible: "+18 | Jogue com responsabilidade.",
    disclaimer:
      "Conteúdo factual e informativo. Não constitui aconselhamento financeiro nem incentivo ao jogo. Prevalece a presunção de inocência: uma queixa, uma notícia ou uma investigação não é uma acusação nem uma condenação.",
    slides: "Slides originais",
    slideText: "Texto extraído dos slides",
    fullText: "Texto do veredito",
    back: "← Todos os vereditos",
    originalLanguage: "Idioma original",
    countryPortugal: "Portugal",
    countryBrazil: "Brasil",
    home: "Início",
    galleryPrev: "Slide anterior",
    galleryNext: "Slide seguinte",
    seal: {
      green: "Selo verde",
      yellow: "Selo amarelo",
      red: "Selo vermelho",
    },
  },
  br: {
    skip: "Pular para o conteúdo",
    nav: "Vereditos",
    indexTitle: "Vereditos",
    indexLead:
      "Análises públicas com Índice de Transparência. O conteúdo é factual e informativo.",
    all: "Ver todos os vereditos",
    latest: "Últimos vereditos",
    latestLead: "As análises mais recentes publicadas nesta versão do site.",
    category: {
      apostas: "Apostas",
      trading: "Trading/Finanças",
    } satisfies Record<VerdictCategory, string>,
    indexName: "Índice de Transparência",
    sources: "Fontes",
    sourcesFromSlides: "Fontes citadas nos slides",
    lastCheck: "Última verificação: 29/12/2026",
    replyTitle: "Direito de resposta e correções",
    reply:
      "Direito de resposta e correções: se for visado ou encontrar um erro, escreva para vereditofinanceiro@gmail.com e corrigimos ou publicamos a sua posição.",
    responsible: "+18 | Jogue com responsabilidade.",
    disclaimer:
      "Conteúdo factual e informativo. Não constitui aconselhamento financeiro nem incentivo ao jogo. Prevalece a presunção de inocência: uma convocação, uma denúncia ou uma ação cível não equivale a condenação.",
    slides: "Slides originais",
    slideText: "Texto extraído dos slides",
    fullText: "Texto do veredito",
    back: "← Todos os vereditos",
    originalLanguage: "Idioma original",
    countryPortugal: "Portugal",
    countryBrazil: "Brasil",
    home: "Início",
    galleryPrev: "Slide anterior",
    galleryNext: "Próximo slide",
    seal: {
      green: "Selo verde",
      yellow: "Selo amarelo",
      red: "Selo vermelho",
    },
  },
  en: {
    skip: "Skip to content",
    nav: "Verdicts",
    indexTitle: "Verdicts",
    indexLead:
      "International verdicts based on public regulator and court decisions, with a Transparency Index.",
    all: "View all verdicts",
    latest: "Latest verdicts",
    latestLead: "The most recent analyses published on this version of the site.",
    category: {
      apostas: "Betting",
      trading: "Trading/Finance",
    } satisfies Record<VerdictCategory, string>,
    indexName: "Transparency Index",
    sources: "Sources",
    sourcesFromSlides: "Sources cited on the slides",
    lastCheck: "Last verified: 29/12/2026",
    replyTitle: "Right of reply and corrections",
    reply:
      "If you are mentioned or spot an error, write to vereditofinanceiro@gmail.com and we will correct it or publish your position.",
    responsible: "18+ | Gamble responsibly.",
    disclaimer:
      "Factual, informational content. It is not financial advice and not an invitation to gamble. The presumption of innocence applies. A settlement made without admitting or denying the findings is neither an admission nor a conviction.",
    slides: "Original slides",
    slideText: "Text extracted from the slides",
    fullText: "Verdict text",
    back: "← All verdicts",
    originalLanguage: "Original language",
    countryPortugal: "Portugal",
    countryBrazil: "Brazil",
    home: "Home",
    galleryPrev: "Previous slide",
    galleryNext: "Next slide",
    seal: {
      green: "Green seal",
      yellow: "Yellow seal",
      red: "Red seal",
    },
  },
} as const;

export function copyFor(locale: VerdictLocale) {
  return verdictCopy[locale];
}
