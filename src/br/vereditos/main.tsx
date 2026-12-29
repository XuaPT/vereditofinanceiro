import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { brVerdicts } from "../../data/verdicts-br";
import "../../index.css";
import { VerdictRouter } from "../../verdicts/VerdictRouter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VerdictRouter locale="br" verdicts={brVerdicts} />
  </StrictMode>,
);
