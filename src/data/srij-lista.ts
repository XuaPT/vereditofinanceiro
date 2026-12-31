import { casaLegalVerdicts } from "./casa-legal";
import type { Verdict } from "./verdicts";

export const SRIJ_LIST_URL =
  "https://www.srij.turismodeportugal.pt/pt/jogos-e-apostas-online/entidades-licenciadas/";

export const SRIJ_LIST_UPDATED = "21/12/2026";
export const SITE_CHECKED = "29/12/2026";

export function legalSlug(listName: string) {
  return listName
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\.pt$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function legalPath(operator: Verdict) {
  return `/${legalSlug(operator.listName || operator.title)}-e-legal/`;
}

export function licenceLine(operator: Verdict) {
  const item = operator.body.find(
    (block) => block.type === "li" && block.text.startsWith("Licença —"),
  );
  return item?.text ?? "";
}

export function licenceType(operator: Verdict) {
  const text = licenceLine(operator).toLowerCase();
  const types: string[] = [];
  if (text.includes("apostas à cota")) types.push("apostas à cota");
  if (text.includes("jogos de fortuna ou azar")) {
    types.push("jogos de fortuna ou azar");
  }
  if (text.includes("jogos de máquinas")) types.push("jogos de máquinas");
  if (text.includes("bingo")) types.push("bingo");
  return types.join(" · ");
}

export function statusLine(operator: Verdict) {
  if (
    operator.slug === "moosh-lupa" ||
    operator.slug === "nossa-aposta-lupa" ||
    operator.slug === "luckia-lupa"
  ) {
    return "Apostas desportivas suspensas";
  }
  const dates = [
    ...licenceLine(operator).matchAll(/prorrogad[ao]s? até ([0-9/]+(?: e [0-9/]+)?)/gi),
  ].map((match) => match[1]);
  if (dates.length === 1) {
    return `Ativa (prorrogada até ${dates[0]})`;
  }
  return "Ativa";
}

export function legalAnswer(operator: Verdict) {
  const name = operator.listName || operator.title;
  if (operator.slug === "moosh-lupa") {
    return `A ${name} consta da lista do SRIJ, mas a exploração da atividade está temporariamente suspensa a pedido da entidade exploradora. As duas licenças estão assinaladas como suspensas.`;
  }
  if (operator.slug === "nossa-aposta-lupa" || operator.slug === "luckia-lupa") {
    return `A ${name} tem licença do SRIJ. A exploração das apostas desportivas à cota está temporariamente suspensa a pedido da entidade exploradora. A licença de casino continua ativa.`;
  }
  return `Sim. A ${name} tem licença do SRIJ.`;
}

export const srijOperators = casaLegalVerdicts
  .filter((item) => !item.hideIndex)
  .sort((a, b) =>
    (a.listName || a.title).localeCompare(b.listName || b.title, "pt"),
  );
