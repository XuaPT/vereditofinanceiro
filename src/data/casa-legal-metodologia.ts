export const casaLegalMetodologia = {
  title: "Metodologia · Casa legal à lupa",
  version: "Versão 1.0 · 29/12/2026 · Veredito Financeiro (@vereditofinanceiro)",
  objective:
    "Avaliar operadores de jogo online licenciados pelo regulador do país com os mesmos critérios públicos, de forma igual para todos e independente de qualquer afiliação. A série começa em Portugal (SRIJ) e a rubrica foi escrita para ser reutilizada no Brasil e noutros mercados internacionais.",
  principles: [
    "Só factos públicos e verificáveis, com fonte e data de consulta. O que não se consegue verificar fica de fora e é registado em fontes.md.",
    "Sem acusações. Uma reclamação é um relato de um consumidor, não uma conclusão.",
    "O índice mede transparência e informação pública disponível, não a qualidade das odds, nem é recomendação de jogo.",
    "A existência ou não de acordo de afiliação não altera nenhum ponto. O slide final diz sempre \"Índice independente de qualquer afiliação.\".",
    "Ofertas temporárias que terminam no dia da consulta são descritas, mas não entram na pontuação.",
  ],
  criteria: [
    {
      name: "1. Licença do regulador — 2 pontos",
      items: [
        "2,0 — consta do registo oficial; entidade exploradora, número(s) de licença e data de emissão confirmados nos documentos oficiais; sem suspensão.",
        "1,0 — consta do registo, mas falta o número ou a data nos documentos públicos.",
        "0 — não consta, ou a licença relevante está suspensa/revogada.",
      ],
    },
    {
      name: "2. Levantamentos — 2 pontos (0,5 por item)",
      items: [
        "0,5 — métodos de levantamento publicados.",
        "0,5 — valor mínimo publicado, ou declaração explícita de que não há mínimo. Se não estiver publicado: 0.",
        "0,5 — prazo de processamento publicado.",
        "0,5 — requisitos de verificação (identidade / titularidade da conta) publicados.",
      ],
    },
    {
      name: "3. Bónus de boas-vindas — 1,5 pontos (0,5 por item)",
      items: [
        "0,5 — oferta atual e condições de acesso publicadas (valor, depósito mínimo).",
        "0,5 — rollover indicado, ou indicação de que não há requisitos de levantamento.",
        "0,5 — odd mínima e/ou prazo de validade publicados.",
      ],
    },
    {
      name: "4. Jogo responsável — 1,5 pontos (0,5 por item)",
      items: [
        "0,5 — limites de depósito/aposta/perda configuráveis.",
        "0,5 — autoexclusão disponível.",
        "0,5 — pausa de jogo ou outras ferramentas/linhas de apoio.",
      ],
    },
    {
      name: "5. Reclamações públicas — 2 pontos",
      items: [
        "Índice de satisfação público (0–100), últimos 12 meses: ≥ 80 → 1,0 · 70–79,9 → 0,75 · 60–69,9 → 0,5 · < 60 → 0,25 · não publicado → 0,5 (neutro).",
        "Taxa de solução/resposta pública: ≥ 95% → 0,5 · 90–94,9% → 0,35 · < 90% → 0,15 · não publicada → 0,25.",
        "Sanções do regulador: nenhuma decisão sancionatória pública encontrada que identifique o operador → 0,5 · sanção pública → 0 a 0,25 conforme gravidade (explicar). \"Não encontrada\" não prova que não exista; o texto diz isso.",
      ],
    },
    {
      name: "6. Empresa e titularidade — 1 ponto",
      items: [
        "0,5 — entidade exploradora identificada no registo oficial.",
        "0,5 — grupo ou acionistas identificados em fonte oficial ou reputável (indicar a data da fonte).",
      ],
    },
  ],
  rounding:
    "Soma dos critérios, arredondada ao inteiro mais próximo (0,5 arredonda para cima). Verde: 8–10 · Amarelo: 4–7 · Vermelho: 0–3.",
  application: [
    ["Critério", "Máx.", "Betclic", "Placard.pt", "Betano"],
    ["1. Licença SRIJ", "2", "2", "2", "2"],
    ["2. Levantamentos", "2", "1,5 (mínimo não publicado)", "2", "1,5 (mínimo não acessível publicamente)"],
    ["3. Bónus", "1,5", "1,5", "1,5", "1,5"],
    ["4. Jogo responsável", "1,5", "1,5", "1,5", "1,5"],
    [
      "5. Reclamações públicas",
      "2",
      "1,75 (70,2 → 0,75; 96,1% → 0,5; sem sanção → 0,5)",
      "1,6 (71,0 → 0,75; 94,7% → 0,35; sem sanção → 0,5)",
      "2 (82,2 → 1,0; 97,1% → 0,5; sem sanção → 0,5)",
    ],
    ["6. Empresa", "1", "1", "1", "1"],
    ["Total", "10", "9,25", "9,6", "9,5"],
    ["Índice (arredondado)", "", "9/10 · verde", "10/10 · verde", "10/10 · verde"],
  ],
  note: "Placard.pt (9,6) e Betano (9,5) ficam ambos em 10/10 pelo arredondamento; os totais por critério aparecem no slide final.",
} as const;
