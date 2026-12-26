import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";

import { AppRoutes } from "@/app/AppRoutes";

const KNOWN_ROUTES = new Set([
  "/",
  "/about-us",
  "/service",
  "/erp",
  "/careers",
  "/contact-us",
  "/admin",
]);

export async function render(url: string) {
  const pathname =
    new URL(url, "https://thijar.com").pathname.replace(/\/+$/, "") || "/";

  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );

  return {
    html,
    statusCode: KNOWN_ROUTES.has(pathname) ? 200 : 404,
  };
}