import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../index.css";
import { EnVerdictsComingSoon } from "../../verdicts/EnVerdictsComingSoon";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EnVerdictsComingSoon />
  </StrictMode>,
);
