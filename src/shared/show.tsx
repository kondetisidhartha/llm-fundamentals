import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

export const show = (page: ReactNode) =>
  createRoot(document.getElementById("root")!).render(<StrictMode>{page}</StrictMode>);
