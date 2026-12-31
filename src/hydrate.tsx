import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

export function mount(node: ReactNode) {
  const root = document.getElementById("root");
  if (!root) {
    throw new Error("Missing #root");
  }
  const app = <StrictMode>{node}</StrictMode>;
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
    return;
  }
  createRoot(root).render(app);
}
