import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { AppRoutes } from "@/app/AppRoutes";

import "@/styles/globals.css";
import { AppProviders } from "./app/providers/AppProviders";

const rootEl = document.getElementById("root");

if (!rootEl) {
  throw new Error('Root element "#root" was not found.');
}

const app = (
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        <AppRoutes />
      </AppProviders>
    </BrowserRouter>
  </StrictMode>
);

// Production pages are prerendered. Hydrate their existing HTML.
// During development, the root is empty, so render normally.
if (rootEl.hasChildNodes()) {
  document.head
    .querySelectorAll("[data-prerender]")
    .forEach((element) => element.remove());

  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}