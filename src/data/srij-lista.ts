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

export function statusLine(operator: Verdict) {
  if (operator.notice && /suspens/i.test(operator.notice)) {
    return operator.notice;
  }
  return licenceLine(operator);
}

export const srijOperators = casaLegalVerdicts
  .filter((item) => !item.hideIndex)
  .sort((a, b) =>
    (a.listName || a.title).localeCompare(b.listName || b.title, "pt"),
  );
