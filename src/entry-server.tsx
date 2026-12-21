// Build-time only: renders one route to HTML so every page ships with its own
// title, meta tags and content, rather than the home page's. Used by
// scripts/prerender.ts after `vite build`. Never loaded in the browser.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { AppRoutes } from "./App";

export interface RenderResult {
  html: string;
  head: {
    title: string;
    meta: string;
    link: string;
    script: string;
  };
}

export function render(url: string): RenderResult {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  );

  const helmet = helmetContext.helmet;

  return {
    html,
    head: {
      title: helmet?.title.toString() ?? "",
      meta: helmet?.meta.toString() ?? "",
      link: helmet?.link.toString() ?? "",
      script: helmet?.script.toString() ?? "",
    },
  };
}
