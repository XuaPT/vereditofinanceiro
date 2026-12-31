import { LegalCheckPage, legalOperatorFromPath } from "../LegalCheckPage";
import { PrivacyPage, TermsPage } from "../LegalDocPage";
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
  const normalized = path.replace(/\/+$/, "");
  if (normalized === "/lista-srij") {
    return <ListaSrijPage />;
  }
  if (normalized === "/privacidade") {
    return <PrivacyPage />;
  }
  if (normalized === "/termos") {
    return <TermsPage />;
  }
  const operator = legalOperatorFromPath(path);
  if (!operator) {
    return <ListaSrijPage />;
  }
  return <LegalCheckPage operator={operator} />;
}
