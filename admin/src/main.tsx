import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/app/App";
import "@/index.css";

const _rootElement = document.getElementById("root");

if (_rootElement) {
  createRoot(_rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
