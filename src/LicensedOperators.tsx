import { casaLegalVerdicts } from "./data/casa-legal";
import { verdictPath } from "./data/verdicts";
import { Seal } from "./verdicts/Seal";

const operators = casaLegalVerdicts
  .filter((item) => !item.hideIndex)
  .sort((a, b) =>
    (a.listName || a.title).localeCompare(b.listName || b.title, "pt"),
  );

function isLebullAffiliate(slug: string) {
  return slug === "lebull-lupa";
}

export function LicensedOperators() {
  return (
    <section className="licensed-operators" aria-labelledby="licensed-operators-title">
      <p className="notice-kicker">SRIJ · Casa legal à lupa</p>
      <h2 id="licensed-operators-title">Onde apostar com licença SRIJ</h2>
      <p className="licensed-operators-lead">
        Operadores com análise publicada na série Casa legal à lupa. O Índice de
        Transparência e o selo são os mesmos da página de cada casa.
      </p>
      <p className="responsible">+18 | Jogue com responsabilidade.</p>
      <p className="licensed-operators-disclosure">
        Alguns links desta página podem ser links de afiliado. Se abrir uma conta
        ou se registar através deles, o Veredito Financeiro pode receber uma
        comissão, sem qualquer custo adicional para si. O link da Lebull é um
        link de afiliado.
      </p>
      <ul className="licensed-operators-list">
        {operators.map((operator) => {
          const affiliate = isLebullAffiliate(operator.slug);
          const name = operator.listName || operator.title;
          return (
            <li key={operator.slug} className="licensed-operator">
              <div className="licensed-operator-main">
                <a className="licensed-operator-name" href={verdictPath("pt", operator)}>
                  {name}
                </a>
                <Seal verdict={operator} locale="pt" />
              </div>
              {operator.notice ? (
                <p className="licensed-operator-note">{operator.notice}</p>
              ) : null}
              {affiliate ? (
                <p className="licensed-operator-affiliate">Link de afiliado</p>
              ) : null}
              <div className="licensed-operator-actions">
                <a className="licensed-operator-verdict" href={verdictPath("pt", operator)}>
                  Ver veredito
                </a>
                {operator.officialUrl ? (
                  <a
                    className="cta"
                    href={operator.officialUrl}
                    target="_blank"
                    rel={affiliate ? "sponsored noopener noreferrer" : "nofollow noopener"}
                  >
                    {operator.officialLabel ?? "Site oficial"}
                  </a>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
