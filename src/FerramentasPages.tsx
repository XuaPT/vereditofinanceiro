import { useMemo, useState } from "react";
import {
  SRIJ_LIST_URL,
  legalAnswer,
  srijOperators,
} from "./data/srij-lista";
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

function FerramentasHeader() {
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
            Duas ferramentas no próprio site: uma calculadora ilustrativa de
            custos de CFD e uma pesquisa das casas já analisadas em Casa legal à
            lupa.
          </p>
        </section>
        <ul className="guia-list">
          <li>
            <a href="/ferramentas/calculadora-custos-cfd/">
              <span>
                <strong>Calculadora de custos de CFD</strong>
                <span>
                  Estima spread, comissões e financiamento a partir dos valores
                  que introduzir.
                </span>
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

  const result = useMemo(() => {
    const marginValue = Number(margin.replace(",", "."));
    const spreadValue = Number(spread.replace(",", "."));
    const priceValue = Number(price.replace(",", "."));
    const commissionValue = Number(commission.replace(",", "."));
    const rateValue = Number(rate.replace(",", "."));
    const daysValue = Number(days.replace(",", "."));
    if (
      ![marginValue, spreadValue, commissionValue, rateValue, daysValue].every(
        (value) => Number.isFinite(value) && value >= 0,
      ) ||
      marginValue <= 0
    ) {
      return null;
    }
    const notional = marginValue * leverage;
    const spreadFraction =
      spreadUnit === "pct"
        ? spreadValue / 100
        : priceValue > 0
          ? spreadValue / priceValue
          : null;
    if (spreadFraction === null) {
      return null;
    }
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
  }, [margin, leverage, spread, spreadUnit, price, commission, rate, days]);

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
            aplica a proteção inicial da margem correspondente.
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

        {result ? (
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
          <p>Introduza valores válidos para ver o resultado.</p>
        )}

        <p className="ferramenta-disclaimer">
          Valores ilustrativos. Cada corretora calcula de forma diferente.
          Confirme no documento de informação fundamental (KID) da corretora.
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

function operatorDomain(officialUrl?: string) {
  if (!officialUrl) {
    return "";
  }
  try {
    const host = new URL(officialUrl).hostname.replace(/^www\./, "");
    if (host.includes("srij.turismodeportugal.pt")) {
      return "";
    }
    return host;
  } catch {
    return "";
  }
}

export function CasaLegalToolPage() {
  const [query, setQuery] = useState(() => {
    if (typeof window === "undefined") {
      return "";
    }
    return new URLSearchParams(window.location.search).get("q") ?? "";
  });
  const normalized = query.trim().toLocaleLowerCase("pt-PT");
  const matches = srijOperators.filter((operator) => {
    if (!normalized) {
      return false;
    }
    const haystack = [
      operator.listName,
      operator.title,
      operator.slug,
      operatorDomain(operator.officialUrl),
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("pt-PT");
    return haystack.includes(normalized);
  });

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
            Pesquise uma marca ou um domínio das casas já analisadas em Casa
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
        {matches.map((operator) => {
          const name = operator.listName || operator.title;
          const domain = operatorDomain(operator.officialUrl);
          return (
            <article key={operator.slug} className="ferramenta-result">
              <h2>{name}</h2>
              {domain ? <p>Domínio na nossa lista: {domain}</p> : null}
              <p>Licenciada pelo SRIJ: sim, segundo os dados deste site.</p>
              <p>{legalAnswer(operator)}</p>
              <p>
                Índice de Transparência: {operator.index}/10 ({operator.indexLabel}).
              </p>
              <p>
                <a href={verdictPath("pt", operator)}>Ver a página à lupa</a>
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
