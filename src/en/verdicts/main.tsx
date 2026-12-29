import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { enVerdicts } from "../../data/verdicts-en";
import "../../index.css";
import { VerdictRouter } from "../../verdicts/VerdictRouter";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <VerdictRouter locale="en" verdicts={enVerdicts} />
  </StrictMode>,
);
