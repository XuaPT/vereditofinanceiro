import { useEffect, useMemo, useState, type ReactNode } from "react";
import alertas from "./data/alertas.json";
import { SRIJ_LIST_URL } from "./data/srij-lista";
import { FerramentasHeader } from "./FerramentasPages";

function parsePtNumber(raw: string): number | null {
  const text = raw.trim().replace(/\s/g, "");
  if (!text) return null;
  let normalized = text;
  if (text.includes(",")) {
    normalized = text.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(text)) {
    normalized = text.replace(/\./g, "");
  }
  if (!/^\d+(\.\d+)?$/.test(normalized)) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
import { SiteFooter } from "./SiteFooter";

const UPDATED = "02/01/2027";
const DISCLAIMER =
  "Ferramenta informativa, não é aconselhamento financeiro/fiscal.";

const IRS68 = "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/pages/irs68.aspx";
const IRS72 = "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/pages/irs72.aspx";
const IRS10 = "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs10.aspx";
const IRS68A = "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cod_download/documents/cirs.pdf";
const DL212 = "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/decreto-lei-212-2026.pdf";
const PPR = "https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Guias/Documents/Guia_Fiscal_produtos_financeiros.pdf";
const CMVM = "https://investidor.cmvm.pt/PInvestidor/";
const BDP = "https://clientebancario.bportugal.pt/pt-pt/noticias";
const ESMA = "https://registers.esma.europa.eu/publication/";
const CMVM_AUTH =
  "https://investidor.cmvm.pt/PInvestidor/Content?Input=4153BA2B06FEB8B26CC1948BECA407989D789DB104259E8C09D7ECEB7901D0CB";

const brackets = [
  { upTo: 8342, normal: 0.122, average: 0.122 },
  { upTo: 12587, normal: 0.152, average: 0.13212 },
  { upTo: 17838, normal: 0.207, average: 0.15416 },
  { upTo: 23089, normal: 0.236, average: 0.17277 },
  { upTo: 29397, normal: 0.306, average: 0.20136 },
  { upTo: 43090, normal: 0.346, average: 0.24732 },
  { upTo: 46566, normal: 0.431, average: 0.26103 },
  { upTo: 86634, normal: 0.446, average: 0.34658 },
  { upTo: Number.POSITIVE_INFINITY, normal: 0.48, average: null },
];

function euro(value: number) {
  return value.toLocaleString("pt-PT", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  });
}

function pct(value: number) {
  return `${value.toLocaleString("pt-PT", { maximumFractionDigits: 2 })}%`;
}

function irsTax(income: number) {
  if (income <= 0) return 0;
  if (income <= 8059) return income * 0.122;
  let lower = 0;
  for (let i = 0; i < brackets.length; i += 1) {
    const bracket = brackets[i];
    if (income <= bracket.upTo) {
      const previous = brackets[i - 1];
      const base = previous?.average ?? 0;
      return lower * base + (income - lower) * bracket.normal;
    }
    lower = bracket.upTo;
  }
  return 0;
}

function solidarity(income: number) {
  if (income <= 80000) return 0;
  if (income <= 250000) return (income - 80000) * 0.025;
  return 170000 * 0.025 + (income - 250000) * 0.05;
}

function daysBetween(start: string, end: string) {
  const a = Date.parse(start);
  const b = Date.parse(end);
  if (!Number.isFinite(a) || !Number.isFinite(b) || b < a) return null;
  return Math.round((b - a) / 86400000);
}

function Faq({ items }: { items: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <section className="guia-faq">
        <h2>Perguntas frequentes</h2>
        {items.map((item) => (
          <div key={item.q}>
            <h3>{item.q}</h3>
            <p>{item.a}</p>
          </div>
        ))}
      </section>
    </>
  );
}

function ToolShell({
  eyebrow,
  title,
  lead,
  children,
  faq,
  sources,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
  faq: { q: string; a: string }[];
  sources: { label: string; href: string }[];
}) {
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <FerramentasHeader />
      <main id="conteudo" className="shell ferramenta-page">
        <p className="verdict-back">
          <a href="/ferramentas/">← Todas as ferramentas</a>
        </p>
        <section className="hero hero-compact">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-lead">{lead}</p>
          <p className="ferramenta-note">Atualizado em {UPDATED}</p>
        </section>
        {children}
        <Faq items={faq} />
        <section>
          <h2>Fontes</h2>
          <ul>
            {sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noopener noreferrer">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        <p className="ferramenta-disclaimer">{DISCLAIMER}</p>
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label>
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} inputMode="decimal" />
    </label>
  );
}

export function MaisValiasPage() {
  const [buy, setBuy] = useState("1.000");
  const [sell, setSell] = useState("1.500");
  const [costs, setCosts] = useState("10");
  const [buyDate, setBuyDate] = useState("2026-01-10");
  const [sellDate, setSellDate] = useState("2026-06-10");
  const [income, setIncome] = useState("20.000");
  const [kind, setKind] = useState<"valores" | "cripto">("valores");
  const [rate, setRate] = useState("28");
  const [threshold, setThreshold] = useState("86.634");

  const result = useMemo(() => {
    const purchase = parsePtNumber(buy);
    const sale = parsePtNumber(sell);
    const cost = parsePtNumber(costs);
    const coletavel = parsePtNumber(income);
    const special = parsePtNumber(rate);
    const last = parsePtNumber(threshold);
    const days = daysBetween(buyDate, sellDate);
    if (
      purchase === null ||
      sale === null ||
      cost === null ||
      coletavel === null ||
      special === null ||
      last === null ||
      days === null
    ) {
      return null;
    }
    const gain = sale - purchase - cost;
    const taxableGain = Math.max(0, gain);
    const excluded = kind === "cripto" && days >= 365;
    const mandatory =
      kind === "valores" && days < 365 && coletavel + taxableGain >= last;
    const autonomous = excluded ? 0 : taxableGain * (special / 100);
    const withGain = irsTax(coletavel + taxableGain) + solidarity(coletavel + taxableGain);
    const withoutGain = irsTax(coletavel) + solidarity(coletavel);
    const aggregated = excluded ? 0 : Math.max(0, withGain - withoutGain);
    return { gain, days, excluded, mandatory, autonomous, aggregated };
  }, [buy, sell, costs, buyDate, sellDate, income, kind, rate, threshold]);

  return (
    <ToolShell
      eyebrow="Ferramenta · IRS"
      title="Simulador de IRS sobre mais-valias"
      lead="Compara a taxa especial de 28% com o englobamento, para rendimentos de 2026. Introduz o rendimento coletável, sem este ganho."
      faq={[
        {
          q: "A taxa de 28% aplica-se sempre?",
          a: "Não. O artigo 72.º permite o englobamento por opção, e o n.º 14 torna o englobamento obrigatório em certos saldos de valores mobiliários detidos menos de 365 dias.",
        },
        {
          q: "Um criptoativo detido 365 dias paga IRS?",
          a: "O artigo 10.º, n.º 22, exclui ganhos e perdas de criptoativos que não sejam valores mobiliários quando a detenção é igual ou superior a 365 dias. A regra anterior estava no n.º 19.",
        },
      ]}
      sources={[
        { label: "CIRS, artigo 68.º, taxas gerais", href: IRS68 },
        { label: "Decreto-Lei n.º 212/2026, taxas de 2026", href: DL212 },
        { label: "CIRS, artigo 72.º, taxas especiais", href: IRS72 },
        { label: "CIRS, artigo 10.º, mais-valias", href: IRS10 },
        { label: "CIRS, artigo 68.º-A, no texto consolidado", href: IRS68A },
      ]}
    >
      <p className="ferramenta-note">Valores para rendimentos de 2026, declarados em 2027.</p>
      <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          Tipo de ativo
          <select value={kind} onChange={(event) => setKind(event.target.value as "valores" | "cripto")}>
            <option value="valores">Ações ou ETF</option>
            <option value="cripto">Criptoativo que não é valor mobiliário</option>
          </select>
        </label>
        <NumberField label="Valor de compra (€)" value={buy} onChange={setBuy} />
        <NumberField label="Valor de venda (€)" value={sell} onChange={setSell} />
        <NumberField label="Custos (€)" value={costs} onChange={setCosts} />
        <label>
          Data de compra
          <input type="date" value={buyDate} onChange={(event) => setBuyDate(event.target.value)} />
        </label>
        <label>
          Data de venda
          <input type="date" value={sellDate} onChange={(event) => setSellDate(event.target.value)} />
        </label>
        <NumberField label="Rendimento coletável, sem este ganho (€)" value={income} onChange={setIncome} />
        <NumberField label="Taxa especial verificada no artigo 72.º (%)" value={rate} onChange={setRate} />
        <NumberField
          label="Valor do último escalão do artigo 68.º (€), editável"
          value={threshold}
          onChange={setThreshold}
        />
      </form>
      {result ? (
        <section className="ferramenta-result">
          <h2>Resultado ilustrativo</h2>
          <p>Mais-valia: {euro(result.gain)}. Dias de detenção: {result.days}.</p>
          {result.excluded ? (
            <p>Ganho excluído de tributação pelo artigo 10.º, n.º 22, porque a detenção é de pelo menos 365 dias.</p>
          ) : (
            <>
              <p>Imposto à taxa especial: {euro(result.autonomous)}.</p>
              <p>Imposto adicional se englobares o ganho: {euro(result.aggregated)}.</p>
              {result.mandatory ? (
                <p>
                  Neste caso o englobamento é obrigatório: valores mobiliários detidos menos de 365 dias e rendimento coletável, com o saldo, igual ou superior ao último escalão. Artigo 72.º, n.º 14.
                </p>
              ) : (
                <p>Podes comparar os dois valores. O englobamento, quando é opção, faz-se na declaração.</p>
              )}
            </>
          )}
          <p className="ferramenta-note">
            O cálculo usa as taxas do artigo 68.º para 2026 e a taxa adicional de solidariedade do artigo 68.º-A. Não inclui o quociente conjugal nem outras deduções.
          </p>
        </section>
      ) : (
        <p className="ferramenta-warning">Preenche os valores no formato 1.000,50 e datas válidas.</p>
      )}
    </ToolShell>
  );
}

export function JurosCompostosPage() {
  const [initial, setInitial] = useState("1.000");
  const [monthly, setMonthly] = useState("100");
  const [annual, setAnnual] = useState("6");
  const [ter, setTer] = useState("0,20");
  const [fee, setFee] = useState("0");
  const [inflation, setInflation] = useState("2");
  const [years, setYears] = useState("10");

  const result = useMemo(() => {
    const start = parsePtNumber(initial);
    const contrib = parsePtNumber(monthly);
    const ret = parsePtNumber(annual);
    const terValue = parsePtNumber(ter);
    const feeValue = parsePtNumber(fee);
    const inf = parsePtNumber(inflation);
    const yearsValue = parsePtNumber(years);
    if ([start, contrib, ret, terValue, feeValue, inf, yearsValue].some((value) => value === null) || !yearsValue) {
      return null;
    }
    const months = Math.round(yearsValue * 12);
    const monthlyRate = (ret! / 100 - terValue! / 100) / 12;
    let nominal = start!;
    const points = [{ year: 0, nominal: start!, real: start! }];
    let paid = start!;
    for (let month = 1; month <= months; month += 1) {
      const added = contrib! * (1 - feeValue! / 100);
      nominal = nominal * (1 + monthlyRate) + added;
      paid += contrib!;
      if (month % 12 === 0) {
        const year = month / 12;
        points.push({
          year,
          nominal,
          real: nominal / (1 + inf! / 100) ** year,
        });
      }
    }
    const gain = Math.max(0, nominal - paid);
    const tax = gain * 0.28;
    const afterTax = nominal - tax;
    const real = afterTax / (1 + inf! / 100) ** yearsValue;
    return { nominal, paid, tax, afterTax, real, points };
  }, [initial, monthly, annual, ter, fee, inflation, years]);

  const max = result ? Math.max(...result.points.map((point) => point.nominal), 1) : 1;

  return (
    <ToolShell
      eyebrow="Ferramenta · ETF"
      title="Juros compostos e ETF"
      lead="Projeta o crescimento com entregas mensais, TER, comissão, inflação e 28% sobre o ganho no fim. Os valores são ilustrativos."
      faq={[
        {
          q: "O gráfico é uma previsão?",
          a: "Não. Usa a rendibilidade anual que introduzires, constante todos os anos. A rendibilidade real varia.",
        },
        {
          q: "Porque se aplica 28% no fim?",
          a: "O saldo de mais-valias de valores mobiliários é tributado à taxa autónoma de 28% pelo artigo 72.º, n.º 1, alínea c), salvo englobamento.",
        },
      ]}
      sources={[
        { label: "CIRS, artigo 72.º", href: IRS72 },
        { label: "CIRS, artigo 10.º", href: IRS10 },
      ]}
    >
      <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
        <NumberField label="Montante inicial (€)" value={initial} onChange={setInitial} />
        <NumberField label="Entrega mensal (€)" value={monthly} onChange={setMonthly} />
        <NumberField label="Rendibilidade anual (%)" value={annual} onChange={setAnnual} />
        <NumberField label="TER anual (%)" value={ter} onChange={setTer} />
        <NumberField label="Comissão da corretora sobre cada entrega (%)" value={fee} onChange={setFee} />
        <NumberField label="Inflação anual (%)" value={inflation} onChange={setInflation} />
        <NumberField label="Anos" value={years} onChange={setYears} />
      </form>
      {result ? (
        <section className="ferramenta-result">
          <h2>Resultado ilustrativo</h2>
          <p>Total entregue: {euro(result.paid)}</p>
          <p>Valor nominal antes de imposto: {euro(result.nominal)}</p>
          <p>Imposto ilustrativo de 28% sobre o ganho: {euro(result.tax)}</p>
          <p>Valor nominal depois de imposto: {euro(result.afterTax)}</p>
          <p>Valor real depois de imposto e inflação: {euro(result.real)}</p>
          <svg className="ferramenta-chart" viewBox="0 0 320 160" role="img" aria-label="Crescimento nominal e real">
            <polyline
              fill="none"
              stroke="#f8fafc"
              strokeWidth="2"
              points={result.points
                .map((point, index) => {
                  const x = 10 + (index / Math.max(result.points.length - 1, 1)) * 300;
                  const y = 150 - (point.nominal / max) * 130;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
            <polyline
              fill="none"
              stroke="#fcd34d"
              strokeWidth="2"
              points={result.points
                .map((point, index) => {
                  const x = 10 + (index / Math.max(result.points.length - 1, 1)) * 300;
                  const y = 150 - (point.real / max) * 130;
                  return `${x},${y}`;
                })
                .join(" ")}
            />
          </svg>
          <p className="ferramenta-note">Linha clara: valor nominal. Linha amarela: valor real, antes do imposto final.</p>
        </section>
      ) : (
        <p className="ferramenta-warning">Preenche os valores no formato 1.000,50.</p>
      )}
    </ToolShell>
  );
}

export function ComissoesFundosPage() {
  const [amount, setAmount] = useState("10.000");
  const [years, setYears] = useState("20");
  const [ret, setRet] = useState("5");
  const [feeA, setFeeA] = useState("1,5");
  const [feeB, setFeeB] = useState("0,2");

  const result = useMemo(() => {
    const start = parsePtNumber(amount);
    const yearsValue = parsePtNumber(years);
    const retValue = parsePtNumber(ret);
    const a = parsePtNumber(feeA);
    const b = parsePtNumber(feeB);
    if ([start, yearsValue, retValue, a, b].some((value) => value === null) || !yearsValue) return null;
    const grow = (fee: number) => start! * (1 + retValue! / 100 - fee / 100) ** yearsValue!;
    const valueA = grow(a!);
    const valueB = grow(b!);
    return { valueA, valueB, lost: valueB - valueA };
  }, [amount, years, ret, feeA, feeB]);

  return (
    <ToolShell
      eyebrow="Ferramenta · fundos"
      title="Comparador de comissões de fundos e PPR"
      lead="Compara duas comissões anuais e mostra a diferença em euros ao fim dos anos que indicares."
      faq={[
        {
          q: "A diferença é só a comissão do último ano?",
          a: "Não. A comissão reduz o capital todos os anos, por isso a diferença acumula-se.",
        },
        {
          q: "Onde confirmo o benefício fiscal de um PPR?",
          a: "No guia oficial de fiscalidade de produtos financeiros e no Estatuto dos Benefícios Fiscais. Esta ferramenta não calcula esse benefício.",
        },
      ]}
      sources={[
        { label: "Portal das Finanças, fiscalidade de produtos financeiros", href: PPR },
      ]}
    >
      <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
        <NumberField label="Montante inicial (€)" value={amount} onChange={setAmount} />
        <NumberField label="Anos" value={years} onChange={setYears} />
        <NumberField label="Rendibilidade anual antes de comissões (%)" value={ret} onChange={setRet} />
        <NumberField label="Comissão anual do produto A (%)" value={feeA} onChange={setFeeA} />
        <NumberField label="Comissão anual do produto B (%)" value={feeB} onChange={setFeeB} />
      </form>
      {result ? (
        <section className="ferramenta-result">
          <h2>Resultado ilustrativo</h2>
          <p>Produto A: {euro(result.valueA)}</p>
          <p>Produto B: {euro(result.valueB)}</p>
          <p>Diferença a favor do produto com menor comissão, neste exemplo: {euro(Math.abs(result.lost))}</p>
          <p>
            Benefícios fiscais de PPR: consulta o{" "}
            <a href={PPR} target="_blank" rel="noopener noreferrer">
              guia oficial
            </a>
            . Esta página não indica montantes desse benefício.
          </p>
        </section>
      ) : (
        <p className="ferramenta-warning">Preenche os valores no formato 1,5 ou 1.000,50.</p>
      )}
    </ToolShell>
  );
}

function decimalFrom(format: "decimal" | "fractional" | "american", raw: string) {
  if (format === "fractional") {
    const [left, right] = raw.split("/");
    const a = parsePtNumber(left ?? "");
    const b = parsePtNumber(right ?? "");
    if (a === null || b === null || b === 0) return null;
    return 1 + a / b;
  }
  const value = parsePtNumber(raw.replace("+", ""));
  if (value === null) return null;
  if (format === "decimal") return value > 1 ? value : null;
  if (value === 0) return null;
  return value > 0 ? 1 + value / 100 : 1 + 100 / Math.abs(value);
}

export function OddsPage() {
  const [format, setFormat] = useState<"decimal" | "fractional" | "american">("decimal");
  const [oddA, setOddA] = useState("2,10");
  const [oddB, setOddB] = useState("1,80");
  const [oddC, setOddC] = useState("");

  const result = useMemo(() => {
    const a = decimalFrom(format, oddA);
    const b = decimalFrom(format, oddB);
    const c = oddC.trim() ? decimalFrom(format, oddC) : null;
    if (a === null || b === null || (oddC.trim() && c === null)) return null;
    const odds = c ? [a, b, c] : [a, b];
    const implied = odds.map((odd) => 1 / odd);
    const overround = implied.reduce((sum, value) => sum + value, 0);
    return { odds, implied, overround };
  }, [format, oddA, oddB, oddC]);

  return (
    <ToolShell
      eyebrow="Ferramenta · odds"
      title="Calculadora de odds"
      lead="Converte odds e mostra a probabilidade implícita e a margem do mercado. Não indica onde apostar."
      faq={[
        {
          q: "O que é a margem do mercado?",
          a: "É a soma das probabilidades implícitas menos 100%. Uma soma acima de 100% indica a margem incluída nas odds.",
        },
        {
          q: "Onde confirmo se uma casa está licenciada?",
          a: "Na lista oficial do SRIJ e na ferramenta Casa legal deste site.",
        },
      ]}
      sources={[
        { label: "SRIJ, entidades licenciadas", href: SRIJ_LIST_URL },
      ]}
    >
      <p className="responsible">+18 | Jogue com responsabilidade.</p>
      <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
        <label>
          Formato
          <select value={format} onChange={(event) => setFormat(event.target.value as typeof format)}>
            <option value="decimal">Decimal</option>
            <option value="fractional">Fracionária, por exemplo 11/10</option>
            <option value="american">Americana</option>
          </select>
        </label>
        <label>
          Odd do resultado 1
          <input value={oddA} onChange={(event) => setOddA(event.target.value)} />
        </label>
        <label>
          Odd do resultado 2
          <input value={oddB} onChange={(event) => setOddB(event.target.value)} />
        </label>
        <label>
          Odd do resultado 3, se existir
          <input value={oddC} onChange={(event) => setOddC(event.target.value)} />
        </label>
      </form>
      {result ? (
        <section className="ferramenta-result">
          <h2>Resultado</h2>
          {result.odds.map((odd, index) => (
            <p key={odd + index}>
              Resultado {index + 1}: odd decimal {odd.toLocaleString("pt-PT", { maximumFractionDigits: 3 })}, probabilidade implícita {pct((1 / odd) * 100)}.
            </p>
          ))}
          <p>Soma das probabilidades implícitas: {pct(result.overround * 100)}.</p>
          <p>Margem do mercado: {pct((result.overround - 1) * 100)}.</p>
          <p>
            <a href={SRIJ_LIST_URL} target="_blank" rel="noopener noreferrer">Lista oficial do SRIJ</a>
            {" · "}
            <a href="/ferramentas/casa-legal/">Casa legal</a>
          </p>
        </section>
      ) : (
        <p className="ferramenta-warning">Introduz odds válidas no formato escolhido.</p>
      )}
    </ToolShell>
  );
}

export function AlertasPage() {
  const [query, setQuery] = useState("");
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) setQuery(fromUrl);
  }, []);
  const normalized = query.trim().toLocaleLowerCase("pt-PT");
  const matches = alertas.alerts.filter((alert) =>
    alert.name.toLocaleLowerCase("pt-PT").includes(normalized),
  );

  return (
    <ToolShell
      eyebrow="Ferramenta · CMVM e Banco de Portugal"
      title="Verificar entidade na CMVM e no Banco de Portugal"
      lead="Pesquisa alertas públicos sobre entidades não autorizadas. A lista deste site é parcial."
      faq={[
        {
          q: "Se o nome não aparecer, a entidade está autorizada?",
          a: "Não. A ausência de alerta não prova autorização. Confirma nas listas oficiais da CMVM, do Banco de Portugal e da ESMA.",
        },
        {
          q: "A lista da CMVM está completa?",
          a: "A própria CMVM diz que a lista publicada não é exaustiva, porque só inclui situações de que teve conhecimento.",
        },
      ]}
      sources={[
        { label: "CMVM, entidades não autorizadas", href: CMVM_AUTH },
        { label: "Portal do Investidor da CMVM", href: CMVM },
        { label: "Banco de Portugal, avisos", href: BDP },
        { label: "Registos da ESMA", href: ESMA },
      ]}
    >
      <p>Dados consultados em {alertas.consulted}.</p>
      <p>{alertas.note}</p>
      <label className="ferramenta-search">
        Nome da entidade
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Ex.: ActivTTa" />
      </label>
      {normalized && matches.length === 0 ? (
        <div className="ferramenta-result">
          <p>Não encontrámos este nome na lista parcial deste site. Isso não quer dizer que a entidade esteja autorizada.</p>
          <p>Confirma na <a href={CMVM} target="_blank" rel="noopener noreferrer">CMVM</a>, no <a href={BDP} target="_blank" rel="noopener noreferrer">Banco de Portugal</a> e nos <a href={ESMA} target="_blank" rel="noopener noreferrer">registos da ESMA</a>.</p>
        </div>
      ) : null}
      {(normalized ? matches : []).map((alert) => (
        <article key={alert.url} className="ferramenta-result">
          <h2>{alert.name}</h2>
          <p>{alert.authority} publicou um alerta a {alert.date}.</p>
          <p>
            <a href={alert.url} target="_blank" rel="noopener noreferrer">Ver o alerta oficial</a>
          </p>
        </article>
      ))}
    </ToolShell>
  );
}

const presets = {
  EURUSD: { pointValue: "10", leverage: 30, note: "Par principal de divisas: limite de retalho 1:30." },
  GOLD: { pointValue: "1", leverage: 20, note: "Ouro: limite de retalho 1:20." },
  US100: { pointValue: "1", leverage: 20, note: "Índice principal: limite de retalho 1:20. O valor do ponto depende da corretora." },
  DE40: { pointValue: "1", leverage: 20, note: "Índice principal: limite de retalho 1:20. O valor do ponto depende da corretora." },
} as const;

export function PosicaoPage() {
  const [account, setAccount] = useState("10.000");
  const [risk, setRisk] = useState("1");
  const [stop, setStop] = useState("20");
  const [instrument, setInstrument] = useState<keyof typeof presets>("EURUSD");
  const [pointValue, setPointValue] = useState("10");
  const [price, setPrice] = useState("1,10");
  const [contract, setContract] = useState("100.000");
  const preset = presets[instrument];

  const result = useMemo(() => {
    const accountValue = parsePtNumber(account);
    const riskValue = parsePtNumber(risk);
    const stopValue = parsePtNumber(stop);
    const point = parsePtNumber(pointValue);
    const priceValue = parsePtNumber(price);
    const contractValue = parsePtNumber(contract);
    if (
      accountValue === null ||
      riskValue === null ||
      stopValue === null ||
      point === null ||
      priceValue === null ||
      contractValue === null ||
      stopValue <= 0 ||
      point <= 0 ||
      contractValue <= 0
    ) {
      return null;
    }
    const riskAmount = accountValue * (riskValue / 100);
    const lots = riskAmount / (stopValue * point);
    const units = lots * contractValue;
    const margin = (units * priceValue) / preset.leverage;
    return { riskAmount, lots, units, margin };
  }, [account, risk, stop, pointValue, price, contract, preset.leverage]);

  return (
    <ToolShell
      eyebrow="Ferramenta · CFD"
      title="Tamanho da posição e risco"
      lead="Calcula um tamanho ilustrativo a partir do risco e do stop. O valor do ponto é editável, porque muda com a corretora."
      faq={[
        {
          q: "O valor do ponto do EURUSD é sempre 10?",
          a: "Não. Depende do tamanho do contrato e da moeda da conta. Por isso o campo é editável.",
        },
        {
          q: "Qual é o limite de alavancagem?",
          a: "Para clientes de retalho, a ESMA fixou 1:30 nos pares principais, 1:20 no ouro e nos índices principais, e limites mais baixos noutros ativos.",
        },
      ]}
      sources={[
        {
          label: "ESMA, medidas de 2018 sobre CFD",
          href: "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors",
        },
        {
          label: "Regulamento da CMVM n.º 5/2019",
          href: "https://diariodarepublica.pt/dr/detalhe/regulamento-cmvm/5-2019-122754276",
        },
      ]}
    >
      <p className="ferramenta-disclaimer">Os CFD são produtos complexos e podes perder o dinheiro investido.</p>
      <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
        <NumberField label="Tamanho da conta (€)" value={account} onChange={setAccount} />
        <NumberField label="Risco por operação (%)" value={risk} onChange={setRisk} />
        <NumberField label="Stop em pips ou pontos" value={stop} onChange={setStop} />
        <label>
          Instrumento
          <select
            value={instrument}
            onChange={(event) => {
              const next = event.target.value as keyof typeof presets;
              setInstrument(next);
              setPointValue(presets[next].pointValue);
            }}
          >
            <option value="EURUSD">EURUSD</option>
            <option value="GOLD">GOLD</option>
            <option value="US100">US100</option>
            <option value="DE40">DE40</option>
          </select>
        </label>
        <p className="ferramenta-note">{preset.note} Também existem limites de 1:10 para outros índices e matérias-primas.</p>
        <NumberField label="Valor de um pip ou ponto, por lote, editável" value={pointValue} onChange={setPointValue} />
        <NumberField label="Preço atual, para a margem" value={price} onChange={setPrice} />
        <NumberField label="Unidades por lote" value={contract} onChange={setContract} />
      </form>
      {result ? (
        <section className="ferramenta-result">
          <h2>Resultado ilustrativo</h2>
          <p>Montante em risco: {euro(result.riskAmount)}</p>
          <p>Lotes: {result.lots.toLocaleString("pt-PT", { maximumFractionDigits: 4 })}</p>
          <p>Unidades: {result.units.toLocaleString("pt-PT", { maximumFractionDigits: 2 })}</p>
          <p>Margem ilustrativa com o limite 1:{preset.leverage}: {euro(result.margin)}</p>
        </section>
      ) : (
        <p className="ferramenta-warning">Preenche os valores no formato 1.000,50.</p>
      )}
      <p className="ferramenta-note">
        Gráficos:{" "}
        <a href="https://www.tradingview.com/?aff_id=1178791" target="_blank" rel="noopener noreferrer">
          TradingView
        </a>{" "}
        (link de afiliado).
      </p>
    </ToolShell>
  );
}

export const extraToolRoutes: Record<string, () => ReactNode> = {
  "/ferramentas/simulador-mais-valias-irs": MaisValiasPage,
  "/ferramentas/juros-compostos-etf": JurosCompostosPage,
  "/ferramentas/simulador-comissoes-fundos-ppr": ComissoesFundosPage,
  "/ferramentas/calculadora-odds": OddsPage,
  "/ferramentas/verificar-entidade-cmvm-bdp": AlertasPage,
  "/ferramentas/tamanho-posicao-risco": PosicaoPage,
};
