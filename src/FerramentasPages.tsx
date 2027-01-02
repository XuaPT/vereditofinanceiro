import { useEffect, useMemo, useState } from "react";
import {
  SRIJ_LIST_URL,
  srijOperators,
} from "./data/srij-lista";
import type { Verdict } from "./data/verdicts";
import { verdictPath } from "./data/verdicts";
import { LocaleSwitch } from "./LocaleSwitch";
import { SiteFooter } from "./SiteFooter";
import { BrandMark } from "./verdicts/BrandMark";
import { VerdictsNav } from "./verdicts/VerdictsNav";

const CMVM_CFD =
  "https://diariodarepublica.pt/dr/detalhe/regulamento-cmvm/5-2019-122754276";
const ESMA_CFD =
  "https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors";

const leverages = [
  { value: 2, label: "1:2" },
  { value: 5, label: "1:5" },
  { value: 10, label: "1:10" },
  { value: 20, label: "1:20" },
  { value: 30, label: "1:30" },
] as const;

export function FerramentasHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="brand" href="/">
          <BrandMark />
          <span className="brand-name">Veredito Financeiro</span>
        </a>
        <div className="header-meta">
          <a className="header-nav-link" href="/ferramentas/">
            Ferramentas
          </a>
          <VerdictsNav locale="pt" />
          <LocaleSwitch current="pt" />
        </div>
      </div>
    </header>
  );
}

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

export function parsePtNumber(raw: string): number | null {
  const text = raw.trim().replace(/\s/g, "");
  if (!text) {
    return null;
  }
  let normalized = text;
  if (text.includes(",")) {
    normalized = text.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(text)) {
    normalized = text.replace(/\./g, "");
  }
  if (!/^\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function FerramentasIndexPage() {
  return (
    <div className="page">
      <a className="skip-link" href="#conteudo">
        Saltar para o conteúdo
      </a>
      <FerramentasHeader />
      <main id="conteudo" className="shell ferramenta-page">
        <section className="hero hero-compact">
          <p className="eyebrow">Portugal · Ferramentas</p>
          <h1>Ferramentas</h1>
          <p className="hero-lead">
            Ferramentas no próprio site: custos de CFD, casas licenciadas, IRS,
            juros compostos, comissões, odds, alertas e tamanho da posição.
          </p>
        </section>
        <ul className="guia-list">
          <li>
            <a href="/ferramentas/calculadora-custos-cfd/">
              <span>
                <strong>Calculadora de custos de CFD</strong>
                <span>
                  Estima spread, comissões e financiamento a partir dos valores
                  que introduzires.
                </span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/simulador-mais-valias-irs/">
              <span>
                <strong>Simulador de IRS sobre mais-valias</strong>
                <span>Compara a taxa de 28% com o englobamento, para rendimentos de 2026.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/juros-compostos-etf/">
              <span>
                <strong>Juros compostos e ETF</strong>
                <span>Projeta entregas, custos, inflação e imposto ilustrativo.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/simulador-comissoes-fundos-ppr/">
              <span>
                <strong>Comissões de fundos e PPR</strong>
                <span>Compara duas comissões anuais e a diferença em euros.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/calculadora-odds/">
              <span>
                <strong>Calculadora de odds</strong>
                <span>Converte odds e mostra a probabilidade implícita e a margem.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/verificar-entidade-cmvm-bdp/">
              <span>
                <strong>Verificar entidade na CMVM e no Banco de Portugal</strong>
                <span>Pesquisa alertas públicos sobre entidades não autorizadas.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/tamanho-posicao-risco/">
              <span>
                <strong>Tamanho da posição e risco</strong>
                <span>Calcula lotes e margem a partir do risco e do stop.</span>
              </span>
            </a>
          </li>
          <li>
            <a href="/ferramentas/casa-legal/">
              <span>
                <strong>Esta casa de apostas é legal em Portugal?</strong>
                <span>
                  Pesquisa as marcas da lista Casa legal à lupa e indica o
                  Índice de Transparência.
                </span>
              </span>
            </a>
          </li>
        </ul>
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}

export function CalculadoraCustosPage() {
  const [margin, setMargin] = useState("1000");
  const [leverage, setLeverage] = useState(30);
  const [spread, setSpread] = useState("0,10");
  const [spreadUnit, setSpreadUnit] = useState<"pct" | "pontos">("pct");
  const [price, setPrice] = useState("1,10");
  const [commission, setCommission] = useState("0");
  const [rate, setRate] = useState("5");
  const [days, setDays] = useState("3");

  const parsed = useMemo(() => {
    const fields = {
      margin: parsePtNumber(margin),
      spread: parsePtNumber(spread),
      commission: parsePtNumber(commission),
      rate: parsePtNumber(rate),
      days: parsePtNumber(days),
      price: spreadUnit === "pontos" ? parsePtNumber(price) : 0,
    };
    const empty = [
      margin,
      spread,
      commission,
      rate,
      days,
      spreadUnit === "pontos" ? price : "0",
    ].some((value) => value.trim() === "");
    return { fields, empty };
  }, [margin, spread, spreadUnit, price, commission, rate, days]);

  const result = useMemo(() => {
    const { fields, empty } = parsed;
    if (empty) {
      return null;
    }
    const marginValue = fields.margin;
    const spreadValue = fields.spread;
    const commissionValue = fields.commission;
    const rateValue = fields.rate;
    const daysValue = fields.days;
    const priceValue = fields.price;
    if (
      marginValue === null ||
      spreadValue === null ||
      commissionValue === null ||
      rateValue === null ||
      daysValue === null ||
      priceValue === null ||
      marginValue <= 0 ||
      (spreadUnit === "pontos" && priceValue <= 0)
    ) {
      return null;
    }
    const notional = marginValue * leverage;
    const spreadFraction =
      spreadUnit === "pct" ? spreadValue / 100 : spreadValue / priceValue;
    const spreadCost = notional * spreadFraction;
    const commissions = commissionValue * 2;
    const financing = notional * (rateValue / 100) * (daysValue / 365);
    const total = spreadCost + commissions + financing;
    return {
      notional,
      spreadCost,
      commissions,
      financing,
      total,
      marginShare: (total / marginValue) * 100,
      breakEven: (total / notional) * 100,
    };
  }, [parsed, leverage, spreadUnit]);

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
          <p className="eyebrow">Ferramenta · CFD</p>
          <h1>Calculadora de custos de CFD</h1>
          <p className="hero-lead">
            Estima o valor nocional, o spread, as comissões de entrada e saída e
            o custo de financiamento. A explicação destes custos está no{" "}
            <a href="/guias/custos-cfd-forex/">guia de custos de CFD e Forex</a>.
          </p>
          <p className="ferramenta-disclaimer">
            Os CFD são produtos complexos e podes perder o dinheiro investido.
          </p>
        </section>

        <form className="ferramenta-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            Montante investido (margem, €)
            <input value={margin} onChange={(event) => setMargin(event.target.value)} inputMode="decimal" />
          </label>
          <label>
            Alavancagem
            <select
              value={leverage}
              onChange={(event) => setLeverage(Number(event.target.value))}
            >
              {leverages.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <p className="ferramenta-note">
            Para clientes de retalho, a{" "}
            <a href={ESMA_CFD} target="_blank" rel="noopener noreferrer">
              ESMA
            </a>{" "}
            fixou em 2018 limites de alavancagem conforme o ativo: 1:30 nos pares
            de moedas principais; 1:20 nos outros pares, no ouro e nos índices
            principais; 1:10 nas matérias-primas que não o ouro e nos índices não
            principais; 1:5 nas ações; 1:2 nas criptomoedas. Em Portugal, o{" "}
            <a href={CMVM_CFD} target="_blank" rel="noopener noreferrer">
              Regulamento da CMVM n.º 5/2019
            </a>{" "}
            exige a margem inicial correspondente a esses limites. O mesmo
            regulamento exige o fecho da posição quando os fundos e os lucros
            líquidos não realizados ficam abaixo de 50% da margem inicial, e a
            proteção do saldo negativo: a tua responsabilidade fica limitada aos
            fundos da conta de CFD junto desse distribuidor.
          </p>
          <label>
            Spread
            <input value={spread} onChange={(event) => setSpread(event.target.value)} inputMode="decimal" />
          </label>
          <label>
            Unidade do spread
            <select
              value={spreadUnit}
              onChange={(event) => setSpreadUnit(event.target.value as "pct" | "pontos")}
            >
              <option value="pct">% do preço</option>
              <option value="pontos">Pontos de preço</option>
            </select>
          </label>
          {spreadUnit === "pontos" ? (
            <label>
              Preço atual
              <input value={price} onChange={(event) => setPrice(event.target.value)} inputMode="decimal" />
            </label>
          ) : null}
          <label>
            Comissão por operação (€)
            <input
              value={commission}
              onChange={(event) => setCommission(event.target.value)}
              inputMode="decimal"
            />
          </label>
          <label>
            Taxa de financiamento anual overnight (%; muitas vezes chamado swap)
            <input value={rate} onChange={(event) => setRate(event.target.value)} inputMode="decimal" />
          </label>
          <label>
            Dias com a posição aberta
            <input value={days} onChange={(event) => setDays(event.target.value)} inputMode="decimal" />
          </label>
        </form>

        {parsed.empty ? (
          <p className="ferramenta-warning">
            Preenche todos os campos obrigatórios. Um campo vazio não conta como
            zero.
          </p>
        ) : result ? (
          <section className="ferramenta-result" aria-labelledby="resultado-titulo">
            <h2 id="resultado-titulo">Resultado ilustrativo</h2>
            <dl>
              <div>
                <dt>Valor nocional da posição</dt>
                <dd>{euro(result.notional)}</dd>
              </div>
              <div>
                <dt>Custo do spread</dt>
                <dd>{euro(result.spreadCost)}</dd>
              </div>
              <div>
                <dt>Comissões (entrada e saída)</dt>
                <dd>{euro(result.commissions)}</dd>
              </div>
              <div>
                <dt>Custo de financiamento</dt>
                <dd>{euro(result.financing)}</dd>
              </div>
              <div>
                <dt>Custo total</dt>
                <dd>
                  {euro(result.total)} · {pct(result.marginShare)} da margem
                </dd>
              </div>
              <div>
                <dt>Quanto o preço tem de subir só para empatar</dt>
                <dd>{pct(result.breakEven)}</dd>
              </div>
            </dl>
            <p className="ferramenta-note">
              O valor nocional é a margem vezes a alavancagem. O custo do spread
              é o nocional vezes o spread. As comissões somam a entrada e a
              saída. O financiamento é o nocional vezes a taxa anual a dividir
              por 365, vezes os dias. O movimento para empatar é o custo total a
              dividir pelo nocional.
            </p>
          </section>
        ) : (
          <p className="ferramenta-warning">
            Introduz números válidos, no formato 1.000 ou 1.000,50.
          </p>
        )}

        <p className="ferramenta-disclaimer">
          Valores ilustrativos. Cada corretora calcula de forma diferente.
          Confirma no documento de informação fundamental (KID) da corretora.
        </p>
        <p>
          Fontes:{" "}
          <a href={CMVM_CFD} target="_blank" rel="noopener noreferrer">
            Regulamento da CMVM n.º 5/2019
          </a>{" "}
          e{" "}
          <a href={ESMA_CFD} target="_blank" rel="noopener noreferrer">
            medidas de intervenção da ESMA de 2018
          </a>
          .
        </p>
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}

function fold(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("pt-PT")
    .trim();
}

export function normalizeSearch(raw: string) {
  let value = fold(raw);
  value = value.replace(/^https?:\/\//, "");
  value = value.replace(/^www\./, "");
  value = value.split(/[/?#]/)[0] ?? "";
  return value.replace(/\/+$/, "");
}

const citationHosts = new Set([
  "arquivo.pt",
  "acapo.pt",
  "concorrencia.pt",
  "extranet.concorrencia.pt",
  "turismodeportugal.pt",
  "srij.turismodeportugal.pt",
]);

function domainsFromData(operator: Verdict) {
  const domains = new Set<string>();
  if (operator.officialUrl) {
    try {
      const host = fold(new URL(operator.officialUrl).hostname.replace(/^www\./, ""));
      if (!citationHosts.has(host) && !host.endsWith(".turismodeportugal.pt")) {
        domains.add(host);
      }
    } catch {
      // The official URL is optional and may be absent.
    }
  }
  const text = JSON.stringify(operator);
  for (const match of text.matchAll(/\b(?:www\.)?((?:[a-z0-9-]+\.)+pt)\b/gi)) {
    const host = fold(match[1] ?? "");
    if (host && !citationHosts.has(host) && !host.endsWith(".turismodeportugal.pt")) {
      domains.add(host);
    }
  }
  return [...domains];
}

function namesFromData(operator: Verdict) {
  const names = [operator.listName, operator.title]
    .filter((value): value is string => Boolean(value))
    .map((value) => fold(value));
  if (operator.listName?.toLowerCase().endsWith(".pt")) {
    names.push(fold(operator.listName.slice(0, -3)));
  }
  return names;
}

function licenceStatus(operator: Verdict) {
  if (operator.slug === "moosh-lupa") {
    return "Licença SRIJ: suspensa, segundo os dados deste site";
  }
  if (operator.slug === "nossa-aposta-lupa" || operator.slug === "luckia-lupa") {
    return "Licença SRIJ: apostas desportivas suspensas; a licença de casino continua ativa, segundo os dados deste site";
  }
  return "Licença SRIJ: ativa, segundo os dados deste site";
}

export function CasaLegalToolPage() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("q");
    if (fromUrl) {
      setQuery(fromUrl);
    }
  }, []);

  const normalized = normalizeSearch(query);
  const exact = normalized
    ? srijOperators.filter((operator) => {
        const names = namesFromData(operator);
        const domains = domainsFromData(operator);
        return names.includes(normalized) || domains.includes(normalized);
      })
    : [];
  const similar =
    normalized && exact.length === 0
      ? srijOperators.filter((operator) => {
          const haystack = [...namesFromData(operator), ...domainsFromData(operator)].join(" ");
          return haystack.includes(normalized);
        })
      : [];
  const matches = exact.length > 0 ? exact : similar;
  const similarOnly = exact.length === 0 && similar.length > 0;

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
          <p className="eyebrow">Ferramenta · SRIJ</p>
          <h1>Esta casa de apostas é legal em Portugal?</h1>
          <p className="hero-lead">
            Pesquisa uma marca ou um domínio das casas já analisadas em Casa
            legal à lupa.
          </p>
        </section>
        <p className="responsible">+18 | Jogue com responsabilidade.</p>
        <label className="ferramenta-search">
          Nome ou domínio
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ex.: Betano ou betano.pt"
          />
        </label>
        {normalized && matches.length === 0 ? (
          <p>
            Não encontrámos esta marca na nossa lista. Isso não quer dizer que
            seja ilegal — confirma sempre na{" "}
            <a href={SRIJ_LIST_URL} target="_blank" rel="noopener noreferrer">
              lista oficial do SRIJ
            </a>
            .
          </p>
        ) : null}
        {similarOnly ? <p>Resultados parecidos</p> : null}
        {matches.map((operator) => {
          const name = operator.listName || operator.title;
          const domains = domainsFromData(operator);
          return (
            <article key={operator.slug} className="ferramenta-result">
              <h2>{name}</h2>
              {domains.length > 0 ? (
                <p>Domínio nos dados deste site: {domains.join(", ")}</p>
              ) : null}
              <p>{licenceStatus(operator)}</p>
              {operator.notice ? <p>{operator.notice}</p> : null}
              <p>
                Índice de Transparência: {operator.index}/10 ({operator.indexLabel}).
              </p>
              {operator.date ? <p>Dados verificados em {operator.date}</p> : null}
              <p>
                <a href={verdictPath("pt", operator)}>Ver a página à lupa</a>
              </p>
              <p>
                <a href={SRIJ_LIST_URL} target="_blank" rel="noopener noreferrer">
                  Lista oficial do SRIJ
                </a>
              </p>
            </article>
          );
        })}
      </main>
      <SiteFooter locale="pt" />
    </div>
  );
}

let ferramentasServerPath = "/ferramentas/";

export function setFerramentasServerPath(path: string) {
  ferramentasServerPath = path;
}

export function FerramentasRouter() {
  const path =
    typeof window === "undefined" ? ferramentasServerPath : window.location.pathname;
  const normalized = path.replace(/\/+$/, "");
  if (normalized === "/ferramentas/calculadora-custos-cfd") {
    return <CalculadoraCustosPage />;
  }
  if (normalized === "/ferramentas/casa-legal") {
    return <CasaLegalToolPage />;
  }
  return <FerramentasIndexPage />;
}
