import { casaLegalMetodologia } from "../data/casa-legal-metodologia";
import { VerdictChrome } from "./VerdictChrome";

export function CasaLegalMetodologiaPage() {
  const data = casaLegalMetodologia;
  return (
    <VerdictChrome locale="pt">
      <p className="verdict-back">
        <a href="/vereditos/">← Todos os vereditos</a>
      </p>
      <section className="hero">
        <p className="eyebrow">Casa legal à lupa</p>
        <h1>{data.title}</h1>
        <p className="hero-lead">{data.version}</p>
      </section>
      <section className="verdict-body">
        <h2>Objetivo</h2>
        <p>{data.objective}</p>
        <h2>Princípios</h2>
        {data.principles.map((item) => (
          <p key={item} className="verdict-bullet">
            {item}
          </p>
        ))}
        <h2>Rubrica (total 10 pontos)</h2>
        {data.criteria.map((criterion) => (
          <article key={criterion.name} className="casa-legal-criterion">
            <h3>{criterion.name}</h3>
            {criterion.items.map((item) => (
              <p key={item} className="verdict-bullet">
                {item}
              </p>
            ))}
          </article>
        ))}
        <h2>Índice final e semáforo</h2>
        <p>{data.rounding}</p>
        <h2>Aplicação — 29/12/2026</h2>
        <p className="casa-legal-scroll-hint">Deslize para ver todas as colunas →</p>
        <div className="casa-legal-table-wrap">
          <table className="casa-legal-table">
            <thead>
              <tr>
                {data.application[0].map((cell) => (
                  <th key={cell}>{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.application.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{data.note}</p>
        <p className="responsible">+18 | Jogue com responsabilidade.</p>
        <p>
          <a href="https://www.srij.turismodeportugal.pt/" target="_blank" rel="noopener noreferrer">
            SRIJ
          </a>
        </p>
      </section>
    </VerdictChrome>
  );
}
