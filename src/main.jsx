// src/main.jsx
import React from "react";
import ReactDOM, { hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./AppRoutes.jsx";
import "./index.css";


// Load Calendly globally (works everywhere)
if (!document.querySelector("#calendly-widget-js")) {
  const s = document.createElement("script");
  s.id = "calendly-widget-js";
  s.src = "https://assets.calendly.com/assets/external/widget.js";
  s.async = true;
  document.body.appendChild(s);
}

const rootEl = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </React.StrictMode>
);

// Prerendered routes already contain markup. Hydrate that markup; the dev
// server starts from an empty root and mounts normally.
if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, app);
} else {
  ReactDOM.createRoot(rootEl).render(app);
}
