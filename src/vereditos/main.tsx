import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ptVerdicts } from "../data/verdicts-pt";
import "../index.css";
import { VerdictRouter } from "../verdicts/VerdictRouter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VerdictRouter locale="pt" verdicts={ptVerdicts} />
  </StrictMode>,
);
