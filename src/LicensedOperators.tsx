import { casaLegalVerdicts } from "./data/casa-legal";
import { verdictPath, type Verdict } from "./data/verdicts";

const operators = casaLegalVerdicts
  .filter((item) => !item.hideIndex)
  .sort(
    (a, b) =>
      b.index - a.index ||
      (a.listName || a.title).localeCompare(b.listName || b.title, "pt"),
  );

function isLebullAffiliate(slug: string) {
  return slug === "lebull-lupa";
}

function suspensionBadge(operator: Verdict) {
  if (operator.slug === "moosh-lupa") {
    return "Licenças suspensas";
  }
  if (operator.slug === "nossa-aposta-lupa" || operator.slug === "luckia-lupa") {
    return "Apostas suspensas";
  }
  return null;
}

export function LicensedOperators() {
  return (
    <section className="licensed-operators" aria-labelledby="licensed-operators-title">
      <p className="notice-kicker">SRIJ · Casa legal à lupa</p>
      <h2 id="licensed-operators-title">Onde apostar com licença SRIJ</h2>
      <p className="licensed-operators-lead">
        Índice de Transparência da série Casa legal à lupa, do mais alto para o
        mais baixo.
      </p>
      <p className="responsible">+18 | Jogue com responsabilidade.</p>
      <ul className="licensed-operators-list">
        {operators.map((operator) => {
          const affiliate = isLebullAffiliate(operator.slug);
          const badge = suspensionBadge(operator);
          const name = operator.listName || operator.title;
          return (
            <li key={operator.slug} className="licensed-operator">
              <div className="licensed-operator-id">
                <a className="licensed-operator-name" href={verdictPath("pt", operator)}>
                  {name}
                </a>
                <span
                  className={`licensed-operator-chip licensed-operator-chip-${operator.seal}`}
                >
                  {operator.index}/10
                </span>
              </div>
              {badge ? (
                <span className="licensed-operator-badge" title={operator.notice}>
                  {badge}
                </span>
              ) : null}
              <div className="licensed-operator-actions">
                <a className="licensed-operator-verdict" href={verdictPath("pt", operator)}>
                  Ver veredito
                </a>
                {operator.officialUrl ? (
                  <span className={affiliate ? "licensed-operator-site-wrap is-affiliate" : "licensed-operator-site-wrap"}>
                    <a
                      className="licensed-operator-site"
                      href={operator.officialUrl}
                      target="_blank"
                      rel={affiliate ? "sponsored noopener noreferrer" : "nofollow noopener"}
                    >
                      {operator.officialLabel ?? "Site oficial"}
                    </a>
                    {affiliate ? (
                      <a
                        className="licensed-operator-star"
                        href="#divulgacao-afiliado"
                        aria-label="Ver nota de afiliação"
                      >
                        *
                      </a>
                    ) : null}
                  </span>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="licensed-operators-disclosure" id="divulgacao-afiliado">
        * Alguns links desta página podem ser links de afiliado. Se abrir uma
        conta ou se registar através deles, o Veredito Financeiro pode receber
        uma comissão, sem qualquer custo adicional para si. O link da Lebull é
        um link de afiliado. Ser afiliado não altera o Índice de Transparência:
        todas as casas são avaliadas com os{" "}
        <a href="/vereditos/casa-legal-metodologia/">mesmos critérios públicos</a>.
      </p>
    </section>
  );
}
