export type GuideSeal = "green" | "yellow" | "red";

export type GuideSource = {
  label: string;
  href: string;
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  items?: string[];
};

export type Guide = {
  slug: string;
  carousel: number;
  title: string;
  metaDescription: string;
  answer: string;
  index: number;
  indexLabel: string;
  seal: GuideSeal;
  sections: GuideSection[];
  faq: GuideFaq[];
  sources: GuideSource[];
};

const cmvmCfd =
  "https://diariodarepublica.pt/dr/detalhe/regulamento-cmvm/5-2019-122754276";
const esmaCfd =
  "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors";
const esmaCopy =
  "https://www.esma.europa.eu/sites/default/files/2023-03/ESMA35-42-1428_Supervisory_Briefing_on_Copy_Trading.pdf";
const esmaAi =
  "https://www.esma.europa.eu/sites/default/files/2025-03/ESMA_Warning_on_the_use_of_AI_-_EN.pdf";
const esmaRegister =
  "https://registers.esma.europa.eu/publication/searchRegister?core=esma_registers_mifid_ifinv";
const esmaRegulated = "https://www.esma.europa.eu/investor-corner/is-the-firm-regulated";
const cmvmEntities =
  "https://www.cmvm.pt/PInstitucional/Content?Input=BDD91E9711EBF5A9D2EFDEC95D0FFC5CF9F3C94D708577D6A4314383DD07E5C2";
const cmvmAlerts =
  "https://investidor.cmvm.pt/PInvestidor/Content?Input=B53B4A39FD3AF1FDA84B7B1E2BDD6B4FB54712A95C3A43F964D4EF7D16A38CD9";
const bdpList = "https://www.bportugal.pt/page/listagem-entidades-autorizadas";
const bdpFaq = "https://clientebancario.bportugal.pt/pt-pt/perguntas-frequentes";
const bdpAlert =
  "https://clientebancario.bportugal.pt/pt-pt/noticias/alerta-tentativas-de-fraude-associadas-ofertas-de-emprego-investimentos-com-retornos";
const bdpInstitutions = "https://clientebancario.bportugal.pt/pt-pt/instituicoes";

export const guides: Guide[] = [
  {
    slug: "custos-cfd-forex",
    carousel: 38,
    title: "Custos reais dos CFD e Forex: spreads, swaps e comissões",
    metaDescription:
      "Custos reais dos CFD e Forex: spread, financiamento overnight e comissões, segundo a CMVM. Estes encargos reduzem o ganho e aumentam a perda.",
    answer:
      "Uma operação de CFD ou forex pode ter spread, comissões e custos de financiamento para manter a posição aberta. A CMVM afirma que estes custos podem ser complexos e pouco transparentes, e que reduzem o desempenho da operação.",
    index: 6,
    indexLabel: "Atenção",
    seal: "yellow",
    sections: [
      {
        heading: "Que custos podem existir",
        paragraphs: [
          "O Regulamento da CMVM n.º 5/2019 descreve os CFD como instrumentos complexos. Indica que, além das taxas de transação, podem acrescer custos de spread, outros custos de financiamento e comissões. Também refere que é comum a cobrança de encargos de financiamento para manter um CFD aberto, como taxas diárias ou noturnas, às quais pode ser acrescentada uma margem comercial.",
          "O mesmo regulamento diz que a margem inicial é o pagamento para entrar num CFD e que esse pagamento não inclui a comissão, as taxas de transação nem outros custos associados.",
        ],
      },
      {
        heading: "Porque o custo altera o resultado",
        paragraphs: [
          "A CMVM afirma que a complexidade e a variedade destes custos dificultam a avaliação do desempenho previsto de um CFD e do impacto das taxas nesse desempenho. Um resultado bruto não é o resultado depois de spread, financiamento e comissões.",
          "Os valores concretos dependem do distribuidor, do instrumento e do tempo em que a posição fica aberta. Este guia não indica um preço de mercado: o preçário e a informação de custos da entidade autorizada é que mostram o encargo aplicável.",
        ],
      },
    ],
    faq: [
      {
        question: "O spread é o único custo de um CFD?",
        answer:
          "Não. A CMVM refere taxas de transação, spread, custos de financiamento, comissões e encargos para manter o CFD aberto, como taxas diárias ou noturnas.",
      },
      {
        question: "A margem inicial inclui as comissões?",
        answer:
          "Não. O Regulamento da CMVM n.º 5/2019 define a margem inicial como o pagamento para entrar no CFD, com exceção da comissão, das taxas de transação e de outros custos associados.",
      },
    ],
    sources: [
      {
        label: "Regulamento da CMVM n.º 5/2019, Diário da República",
        href: cmvmCfd,
      },
    ],
  },
  {
    slug: "alavancagem-1-30",
    carousel: 39,
    title: "Alavancagem 1:30 na UE: o que significa para clientes de retalho",
    metaDescription:
      "Alavancagem 1:30 na UE: a ESMA fixou 30:1 nos pares de moedas principais. Em Portugal, a CMVM exige margem inicial de 3,33% nesses pares.",
    answer:
      "Para clientes de retalho, a ESMA limitou a alavancagem na abertura de CFD a 30:1 nos pares de moedas principais. Em Portugal, a CMVM aplica essa restrição: a margem inicial mínima é 3,33% do valor nocional quando o par usa apenas dólar americano, euro, iene, libra, dólar canadiano ou franco suíço.",
    index: 6,
    indexLabel: "Atenção",
    seal: "yellow",
    sections: [
      {
        heading: "O que o limite 1:30 quer dizer",
        paragraphs: [
          "A ESMA descreveu limites de alavancagem na abertura de uma posição por um cliente de retalho, de 30:1 a 2:1, conforme a volatilidade do subjacente: 30:1 nos pares de moedas principais; 20:1 nos outros pares, no ouro e nos índices principais; 10:1 nas matérias-primas que não o ouro e nos índices não principais; 5:1 nas ações individuais e noutros valores de referência; 2:1 nas criptomoedas.",
          "O Regulamento da CMVM n.º 5/2019 traduz a proteção inicial da margem em percentagens do valor nocional. Para os pares formados por duas das moedas indicadas, a margem é 3,33%. Para ouro, índices principais e pares com pelo menos uma moeda fora dessa lista, a margem é 5%.",
        ],
      },
      {
        heading: "Outras proteções de retalho",
        paragraphs: [
          "A CMVM exige ainda proteção de encerramento da margem quando os fundos e os lucros líquidos não realizados ficam abaixo de metade da margem inicial, e proteção do saldo negativo: a responsabilidade do investidor não profissional fica limitada aos fundos da conta de CFD junto desse distribuidor.",
          "A advertência de risco padrão do regulamento diz que os CFD são instrumentos complexos, com elevado risco de perda rápida devido à alavancagem, e que entre 74% e 89% das contas de investidores não profissionais perdem dinheiro quando negoceiam CFD. A ESMA publicou esse intervalo com base em análises das autoridades nacionais.",
        ],
      },
    ],
    faq: [
      {
        question: "O limite 1:30 aplica-se a todos os CFD?",
        answer:
          "Não. A ESMA fixou 30:1 apenas para pares de moedas principais. Outros subjacentes têm limites mais baixos, até 2:1 nas criptomoedas.",
      },
      {
        question: "Um cliente de retalho pode perder mais do que tem na conta de CFD?",
        answer:
          "O Regulamento da CMVM n.º 5/2019 exige proteção do saldo negativo: a responsabilidade fica limitada aos fundos dessa conta de negociação de CFD junto do distribuidor.",
      },
    ],
    sources: [
      { label: "ESMA, medidas sobre CFD e opções binárias, 27/03/2018", href: esmaCfd },
      {
        label: "Regulamento da CMVM n.º 5/2019, Diário da República",
        href: cmvmCfd,
      },
    ],
  },
  {
    slug: "cursos-de-trading",
    carousel: 40,
    title: "Cursos de trading: checklist antes de pagar",
    metaDescription:
      "Antes de pagar um curso de trading, confirme quem ensina, o que está incluído, se há promessa de rendimento e se a entidade está autorizada pela CMVM.",
    answer:
      "Um curso de trading não é, por si, um serviço de investimento autorizado. Antes de pagar, peça por escrito quem ensina, o que o preço inclui, se há promessa de rendimento, se os resultados podem ser verificados, quais são as condições de reembolso e se alguém ganha além do preço do curso.",
    index: 7,
    indexLabel: "Checklist útil",
    seal: "yellow",
    sections: [
      {
        heading: "Seis perguntas antes de pagar",
        paragraphs: [
          "Estas perguntas servem para reunir factos antes de pagar. Não são uma avaliação de um curso concreto.",
        ],
        items: [
          "Quem ensina, e essa pessoa ou entidade está identificada com nome legal?",
          "O que o preço inclui, e o que fica de fora?",
          "O curso promete rendimento, rendimento garantido ou ausência de risco?",
          "Os resultados apresentados podem ser verificados, ou são só capturas e testemunhos?",
          "Quais são as condições de reembolso, por escrito?",
          "Quem ganha além do preço do curso, por exemplo se o curso encaminhar para uma corretora?",
        ],
      },
      {
        heading: "O que as autoridades oficiais já pedem",
        paragraphs: [
          "O Portal do Cliente Bancário recomenda verificar se a entidade está autorizada, não responder a contactos suspeitos e pedir a informação necessária. Uma promessa de remuneração muito acima da média do mercado é um dos esquemas fraudulentos descritos nesse portal.",
          "Se o curso encaminhar para abrir conta ou negociar, a autorização da entidade que presta o serviço de investimento confirma-se na CMVM, no Banco de Portugal quando se trate de instituição por ele supervisionada, e no registo da ESMA. Um curso pago não substitui essa verificação.",
        ],
      },
    ],
    faq: [
      {
        question: "Um curso de trading precisa de autorização da CMVM?",
        answer:
          "A autorização da CMVM diz respeito à prestação de serviços de intermediação financeira. Se o curso apenas vende formação, isso não prova que a formação seja adequada. Se houver recomendação ou execução de investimentos, a entidade que presta esse serviço tem de estar autorizada.",
      },
      {
        question: "Uma promessa de rendimento garantido no curso é um sinal de alerta?",
        answer:
          "Sim. O Portal do Cliente Bancário descreve como esquema fraudulento a proposta de aplicação de dinheiro com remunerações muito acima da média do mercado.",
      },
    ],
    sources: [
      { label: "Portal do Cliente Bancário, perguntas frequentes", href: bdpFaq },
      { label: "CMVM, entidades autorizadas", href: cmvmEntities },
      { label: "Banco de Portugal, instituições autorizadas", href: bdpList },
    ],
  },
  {
    slug: "rendimento-garantido-ponzi",
    carousel: 41,
    title: "Rendimento garantido: como reconhecer um esquema Ponzi",
    metaDescription:
      "Rendimento garantido pode ser um esquema em pirâmide. O Portal do Cliente Bancário explica que a remuneração depende de novos participantes.",
    answer:
      "Um esquema em pirâmide, também chamado Ponzi, propõe uma aplicação inicial cuja remuneração depende das aplicações angariadas depois junto de outras pessoas. O Portal do Cliente Bancário inclui este esquema entre as fraudes e recomenda confirmar se a entidade está autorizada.",
    index: 1,
    indexLabel: "Muitos sinais de alerta",
    seal: "red",
    sections: [
      {
        heading: "Como o esquema é descrito",
        paragraphs: [
          "Nas perguntas frequentes, o Portal do Cliente Bancário descreve esquemas em pirâmide como situações em que normalmente é proposta uma aplicação inicial de dinheiro, cuja remuneração depende das aplicações que se consigam angariar no futuro junto de outras pessoas.",
          "O mesmo portal refere propostas de aplicação de dinheiro com remunerações muito acima da média do mercado, através de contactos ao domicílio, telefónicos, por correio eletrónico ou por outros meios.",
        ],
      },
      {
        heading: "O que fazer perante um contacto",
        paragraphs: [
          "O Portal do Cliente Bancário recomenda verificar se a entidade está autorizada pelo Banco de Portugal, não responder a contactos suspeitos ou de fontes desconhecidas e pedir a informação necessária. Se houver dúvida, a operação não deve avançar.",
          "Quando a proposta envolve instrumentos financeiros, a lista de entidades autorizadas e os alertas da CMVM são a fonte para confirmar se quem oferece o investimento pode prestar esse serviço em Portugal. A CMVM publica alertas sobre entidades não autorizadas.",
          "O Banco de Portugal publicou também, no Portal do Cliente Bancário, um alerta de 30 de abril de 2024 sobre tentativas de fraude associadas a investimentos com retornos avultados.",
        ],
      },
    ],
    faq: [
      {
        question: "Um rendimento apresentado como garantido pode ser um esquema em pirâmide?",
        answer:
          "Pode. O Portal do Cliente Bancário descreve o esquema em pirâmide como uma aplicação cuja remuneração depende de novas aplicações angariadas junto de outras pessoas, e alerta para remunerações muito acima da média do mercado.",
      },
      {
        question: "Onde se confirma se a entidade está autorizada?",
        answer:
          "No Banco de Portugal, para instituições por ele supervisionadas, e na CMVM, para intermediários financeiros. O Portal do Cliente Bancário remete para a lista de instituições autorizadas.",
      },
    ],
    sources: [
      { label: "Portal do Cliente Bancário, perguntas frequentes", href: bdpFaq },
      { label: "Portal do Cliente Bancário, alerta de 30/04/2024", href: bdpAlert },
      { label: "CMVM, alertas a investidores", href: cmvmAlerts },
      { label: "Banco de Portugal, instituições autorizadas", href: bdpList },
    ],
  },
  {
    slug: "copy-trading",
    carousel: 42,
    title: "Copy trading: riscos e o que a ESMA diz",
    metaDescription:
      "Copy trading copia as operações de outro trader. A ESMA exige informação equilibrada sobre riscos, custos e desempenho passado.",
    answer:
      "Copy trading permite negociar copiando as operações de outro trader. A ESMA diz que a informação, incluindo a publicidade, tem de ser correta, clara e não enganosa, e que os benefícios não podem ser apresentados sem os riscos. A plataforma pode cobrar custos, e o trader copiado pode ser remunerado.",
    index: 5,
    indexLabel: "Atenção",
    seal: "yellow",
    sections: [
      {
        heading: "O que é o serviço",
        paragraphs: [
          "No briefing de supervisão de 30 de março de 2023, a ESMA descreve o copy trading como um serviço em que o cliente copia operações de outro trader, muitas vezes de forma automática. Esse trader é também designado fornecedor de sinal.",
          "A ESMA espera que a firma informe o cliente sobre o serviço e os riscos, e que a publicidade seja equilibrada: se refere benefícios, deve indicar os riscos com o mesmo destaque.",
        ],
      },
      {
        heading: "Custos, remuneração e desempenho",
        paragraphs: [
          "A ESMA recorda que a firma deve informar o cliente de retalho sobre todos os custos e encargos do serviço e do instrumento, antes da prestação do serviço ou da operação, nos termos aplicáveis.",
          "O briefing indica que podem existir conflitos de interesses quando o trader copiado recebe remuneração da firma, e que essa remuneração pode ser fixa ou variável. O cliente deve poder perceber quem é pago, e como.",
          "Se a firma mostrar desempenho passado, a ESMA diz que essa informação deve ser uma representação fiel, não deve ser o elemento mais destacado da comunicação e deve indicar o método de cálculo. Um ranking que mostre só ganhos recentes, sem o período completo e sem custos, não cumpre essa exigência de representação fiel. O briefing também diz que previsões futuras não são um indicador fiável do desempenho futuro.",
        ],
      },
    ],
    faq: [
      {
        question: "Copiar outro trader elimina o risco de perda?",
        answer:
          "Não. A ESMA exige que os riscos do copy trading sejam apresentados com o mesmo destaque que os benefícios. Copiar operações não transforma o produto num investimento sem risco.",
      },
      {
        question: "O trader copiado pode ser pago?",
        answer:
          "Sim. O briefing da ESMA refere que o trader copiado pode receber remuneração da firma e que isso pode criar conflitos de interesses.",
      },
    ],
    sources: [
      {
        label: "ESMA, Supervisory Briefing on copy trading, 30/03/2023",
        href: esmaCopy,
      },
      {
        label: "ESMA, comunicado sobre a supervisão do copy trading",
        href: "https://www.esma.europa.eu/press-news/esma-news/esma-provides-guidance-supervision-copy-trading-services",
      },
    ],
  },
  {
    slug: "verificar-corretora",
    carousel: 43,
    title: "Como verificar se uma corretora é autorizada",
    metaDescription:
      "Para verificar uma corretora, consulte a CMVM, o Banco de Portugal e o registo da ESMA. O nome legal, o país, o registo e o domínio têm de coincidir.",
    answer:
      "Antes de entregar dinheiro, confirme a autorização em três sítios oficiais: a lista da CMVM, a lista do Banco de Portugal quando a entidade for uma instituição por ele supervisionada, e o registo da ESMA. O nome legal, o país, o estado do registo e o domínio têm de coincidir com o que lhe foi apresentado.",
    index: 9,
    indexLabel: "Verificação essencial",
    seal: "green",
    sections: [
      {
        heading: "CMVM",
        paragraphs: [
          "A CMVM publica as entidades autorizadas ou registadas para intermediação financeira em Portugal, incluindo empresas de investimento em livre prestação de serviços. A ficha da entidade indica os serviços autorizados e os sítios onde o investidor pode movimentar a conta.",
          "A CMVM publica também alertas sobre entidades não autorizadas. Não aparecer num alerta não prova que a entidade esteja autorizada: a confirmação faz-se na lista de autorizadas. Escreva o endereço oficial; não use um link enviado por mensagem ou anúncio.",
        ],
      },
      {
        heading: "Banco de Portugal",
        paragraphs: [
          "O Portal do Cliente Bancário diz que, antes de contratar, o cliente deve confirmar que a instituição está registada no Banco de Portugal e pode exercer a atividade em causa. A listagem de instituições autorizadas está no sítio do Banco de Portugal.",
          "Uma corretora que presta serviços de investimento pode estar sujeita à CMVM mesmo quando também é instituição de crédito. Consulte o registo que corresponde ao serviço oferecido.",
        ],
      },
      {
        heading: "Registo da ESMA e país de origem",
        paragraphs: [
          "A ESMA diz que uma firma só pode prestar serviços de investimento se estiver autorizada por um regulador da União Europeia. No registo da ESMA, a firma deve aparecer como empresa de investimento e com estado ativo.",
          "Confirme também o regulador do país de origem. O nome legal, o país, o número ou estado do registo e o domínio têm de ser os mesmos. Um nome comercial parecido, ou um domínio diferente do que consta no registo, não chega.",
        ],
      },
    ],
    faq: [
      {
        question: "Basta a corretora dizer que é regulada?",
        answer:
          "Não. A ESMA recomenda verificar a autorização nos registos públicos. A CMVM e o Banco de Portugal publicam as listas oficiais.",
      },
      {
        question: "Se a entidade não aparece nos alertas da CMVM, está autorizada?",
        answer:
          "Não necessariamente. Os alertas não são a lista completa. A autorização confirma-se na lista de entidades autorizadas.",
      },
    ],
    sources: [
      { label: "CMVM, entidades autorizadas", href: cmvmEntities },
      { label: "CMVM, alertas a investidores", href: cmvmAlerts },
      { label: "Banco de Portugal, instituições autorizadas", href: bdpList },
      { label: "Portal do Cliente Bancário, instituições", href: bdpInstitutions },
      { label: "ESMA, Is the firm regulated?", href: esmaRegulated },
      { label: "ESMA Registers, empresas de investimento", href: esmaRegister },
    ],
  },
  {
    slug: "bots-trading-ia",
    carousel: 44,
    title: "Bots de trading com IA: promessas e realidade",
    metaDescription:
      "Um bot de trading com IA não garante ganhos. A ESMA alerta que estas ferramentas podem dar informação incorreta e que ninguém prevê o mercado.",
    answer:
      "Um bot ou uma ferramenta de IA não garante ganhos. A ESMA afirma que ninguém, incluindo ferramentas de IA, consegue prever os mercados, e que estas ferramentas podem gerar informação incorreta, desatualizada ou incompleta. Um backtest mostra apenas como uma regra teria corrido no passado.",
    index: 3,
    indexLabel: "Muitos sinais de alerta",
    seal: "red",
    sections: [
      {
        heading: "O que a ESMA diz sobre IA e investimento",
        paragraphs: [
          "No aviso de 2025 sobre o uso de inteligência artificial para investir, a ESMA afirma que ferramentas públicas de IA não estão autorizadas nem supervisionadas por reguladores financeiros e não têm obrigação de agir no interesse do investidor.",
          "A ESMA diz também que sítios e aplicações que vendem sinais gerados por IA, muitas vezes mediante mensalidades, podem afirmar uma capacidade de prever preços. A negociação é arriscada e prever movimentos de preços é extremamente difícil, se não impossível. A ESMA recomenda não confiar em promessas de rendimentos excessivamente elevados.",
        ],
      },
      {
        heading: "Backtest e resultados passados",
        paragraphs: [
          "Um backtest aplica uma regra a dados passados. Mostra um resultado simulado nesse período. Não é uma conta real e pode estar ajustado aos mesmos dados usados para escolher a regra.",
          "A ESMA, no briefing sobre copy trading, exige que o desempenho passado seja apresentado de forma fiel e que o desempenho simulado não seja usado como se fosse um resultado futuro fiável. A mesma cautela aplica-se a um bot: resultados passados, reais ou simulados, não garantem resultados futuros.",
        ],
      },
    ],
    faq: [
      {
        question: "Um bot de trading com IA pode garantir lucro?",
        answer:
          "Não. A ESMA afirma que ninguém, incluindo ferramentas com IA, pode garantir sucesso no mercado, e recomenda desconfiar de promessas de rendimentos demasiado elevados.",
      },
      {
        question: "Um backtest prova que o bot vai ganhar?",
        answer:
          "Não. Um backtest descreve um resultado simulado no passado. A ESMA trata o desempenho simulado e as previsões como informação que não é um indicador fiável do futuro.",
      },
    ],
    sources: [
      { label: "ESMA, Warning on the use of AI for investing, 2025", href: esmaAi },
      {
        label: "ESMA, Supervisory Briefing on copy trading, 30/03/2023",
        href: esmaCopy,
      },
    ],
  },
];

export function guidePath(guide: Guide) {
  return `/guias/${guide.slug}/`;
}

export function guideFromPath(pathname: string) {
  const normalized = pathname.replace(/\/+$/, "") + "/";
  return guides.find((guide) => guidePath(guide) === normalized);
}
