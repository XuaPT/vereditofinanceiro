import { renderToString } from "react-dom/server";
import App from "./App";
import BrApp from "./br/App";
import EnApp from "./en/App";
import { brVerdicts } from "./data/verdicts-br";
import { enVerdicts } from "./data/verdicts-en";
import { ptVerdicts } from "./data/verdicts-pt";
import { SeoRouter, setSeoServerPath } from "./seo/SeoRouter";
import { setServerPath, VerdictRouter } from "./verdicts/VerdictRouter";

export function render(url: string) {
  const path = url.endsWith("/") ? url : `${url}/`;
  setServerPath(path);
  setSeoServerPath(path);
  if (path === "/") return renderToString(<App />);
  if (path === "/br/") return renderToString(<BrApp />);
  if (path === "/en/") return renderToString(<EnApp />);
  if (path.startsWith("/br/vereditos")) {
    return renderToString(<VerdictRouter locale="br" verdicts={brVerdicts} />);
  }
  if (path.startsWith("/en/verdicts")) {
    return renderToString(<VerdictRouter locale="en" verdicts={enVerdicts} />);
  }
  if (path.startsWith("/vereditos")) {
    return renderToString(<VerdictRouter locale="pt" verdicts={ptVerdicts} />);
  }
  return renderToString(<SeoRouter />);
}
