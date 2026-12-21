// Runs after `vite build`. Renders every public page to static HTML so search
// engines, social previews and AI crawlers see each page's own title, meta
// description, canonical URL and heading without running JavaScript.
//
// For each path in src/lib/publicPaths.ts it writes dist/<path>/index.html.
// Vercel serves those files directly; the SPA rewrite in vercel.json only
// catches paths with no file. The browser app then takes over as before.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { getAllPublicPaths } from "../src/lib/publicPaths";

interface RenderResult {
  html: string;
  head: { title: string; meta: string; link: string; script: string };
}

const ROOT = resolve(import.meta.dirname, "..");
const DIST = resolve(ROOT, "dist");
const SSR_ENTRY = resolve(ROOT, "dist-ssr/entry-server.js");

const { render } = (await import(pathToFileURL(SSR_ENTRY).href)) as {
  render: (url: string) => RenderResult;
};

const template = readFileSync(resolve(DIST, "index.html"), "utf-8");

const ROOT_OPEN = '<div id="root">';
const rootStart = template.indexOf(ROOT_OPEN);
// #root is the last element in <body>, so its closing tag is the last </div>.
const bodyEnd = template.indexOf("</body>", rootStart);
const rootEnd = template.lastIndexOf("</div>", bodyEnd);
if (rootStart === -1 || bodyEnd === -1 || rootEnd === -1) {
  throw new Error('prerender: could not find <div id="root"> in dist/index.html');
}

// Read a tag's attribute from a string of rendered tags.
function readMeta(tags: string, attr: "name" | "property", key: string): string | null {
  const tag = tags.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`));
  return tag?.[0].match(/content="([^"]*)"/)?.[1] ?? null;
}

// Remove a default <meta> from the template's head.
function dropMeta(head: string, attr: "name" | "property", key: string): string {
  return head.replace(new RegExp(`\\s*<meta[^>]*${attr}="${key}"[^>]*>`, "g"), "");
}

function buildPage(path: string): string {
  const { html, head } = render(path);
  if (!head.title) {
    throw new Error(`prerender: ${path} rendered no <title>. Every page needs a Helmet title.`);
  }

  // Both come from React's rendered output, so they are already HTML-escaped.
  const pageTitle = head.title.replace(/<[^>]+>/g, "");
  const pageDescription = readMeta(head.meta, "name", "description");

  let headHtml = template.slice(0, rootStart);
  const bodyTail = template.slice(rootEnd + "</div>".length);

  // The page's own <title> and description replace the home page defaults.
  headHtml = headHtml.replace(/\s*<title>[\s\S]*?<\/title>/, "");
  headHtml = dropMeta(headHtml, "name", "description");

  // Social preview tags: use what the page sets, otherwise its own title and
  // description, so a shared link never shows the home page's text.
  const social: Array<["name" | "property", string, string | null]> = [
    ["property", "og:title", pageTitle],
    ["property", "og:description", pageDescription],
    ["name", "twitter:title", pageTitle],
    ["name", "twitter:description", pageDescription],
  ];
  const extraTags: string[] = [];
  for (const [attr, key, fallback] of social) {
    const own = readMeta(head.meta, attr, key);
    headHtml = dropMeta(headHtml, attr, key);
    if (!own && fallback) {
      // data-rh lets Helmet swap these out when the reader moves to another page.
      extraTags.push(`<meta data-rh="true" ${attr}="${key}" content="${fallback}">`);
    }
  }
  // Any other tag the page sets (og:type, og:image, ...) replaces the default.
  for (const match of head.meta.matchAll(/<meta[^>]*(name|property)="([^"]+)"[^>]*>/g)) {
    const attr = match[1] as "name" | "property";
    const key = match[2];
    if (key !== "description" && !social.some(([, k]) => k === key)) {
      headHtml = dropMeta(headHtml, attr, key);
    }
  }

  const pageHead = [head.title, head.meta, ...extraTags, head.link, head.script]
    .filter(Boolean)
    .join("\n    ");
  headHtml = headHtml.replace(/\s*<\/head>/, `\n    ${pageHead}\n  </head>`);

  return `${headHtml}${ROOT_OPEN}${html}</div>${bodyTail}`;
}

const paths = getAllPublicPaths();
for (const path of paths) {
  const page = buildPage(path);
  const file = path === "/" ? resolve(DIST, "index.html") : resolve(DIST, `.${path}/index.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
}

rmSync(resolve(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${paths.length} page(s) into dist/.`);
