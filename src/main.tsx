/**
 * Ponto de entrada da aplicacao.
 * Monta o componente raiz <App /> dentro da div#root do index.html.
 */
import React from "react";
import ReactDOM from "react-dom/client";
import App from "@/App";
import "@/index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
