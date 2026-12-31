import { LegalCheckPage, legalOperatorFromPath } from "../LegalCheckPage";
import { ListaSrijPage } from "../ListaSrijPage";
import { setServerPath } from "../verdicts/VerdictRouter";

let serverPath = "/";

export function setSeoServerPath(path: string) {
  serverPath = path;
  setServerPath(path);
}

export function SeoRouter() {
  const path =
    typeof window === "undefined" ? serverPath : window.location.pathname;
  if (path.replace(/\/+$/, "") === "/lista-srij") {
    return <ListaSrijPage />;
  }
  const operator = legalOperatorFromPath(path);
  if (!operator) {
    return <ListaSrijPage />;
  }
  return <LegalCheckPage operator={operator} />;
}
