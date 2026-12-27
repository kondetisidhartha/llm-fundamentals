import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TokensPage } from "./tokens/TokensPage";
import "./style.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TokensPage />
  </StrictMode>,
);
