// Controle van de statische export in out/ (draait na `next build`, zie package.json).
// Altijd: interne links en ankers bestaan, externe links hebben rel="noopener noreferrer".
// In productie (SITE_ENV=production of VERCEL_ENV=production) ook: geen placeholders of voorbeeldteksten.
// Geen dependencies; Node 18+.

import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const isProduction =
  process.env.SITE_ENV === "production" || process.env.VERCEL_ENV === "production";

if (!existsSync(root)) {
  console.error("check-site: map out/ ontbreekt. Draai eerst `next build`.");
  process.exit(1);
}

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "_next" ? [] : htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

const pages = new Map(htmlFiles(root).map((p) => [p, readFileSync(p, "utf8")]));
const rel = (p) => "/" + relative(root, p);

function targetFile(href) {
  const path = href.split("#")[0].split("?")[0];
  if (path === "" || path === "/") return join(root, "index.html");
  const clean = path.replace(/^\//, "");
  return clean.endsWith("/") ? join(root, clean, "index.html") : join(root, clean);
}

const problems = [];

for (const [file, html] of pages) {
  const dir = relative(root, dirname(file));
  const pageUrl = dir ? `/${dir}/` : "/";

  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(href) || href.startsWith("/_next/")) continue;
    const absolute = href.startsWith("#") ? pageUrl + href : href;
    const target = targetFile(absolute);
    if (!existsSync(target)) {
      problems.push(`${rel(file)}: kapotte link ${href}`);
      continue;
    }
    const anchor = absolute.includes("#") ? decodeURIComponent(absolute.split("#")[1]) : "";
    if (anchor && pages.has(target) && !pages.get(target).includes(`id="${anchor}"`)) {
      problems.push(`${rel(file)}: anker #${anchor} bestaat niet op ${rel(target)}`);
    }
  }

  // Lokale afbeeldingen (src en srcset) moeten bestaan.
  for (const [, attr, value] of html.matchAll(/\s(src|srcSet|srcset)="([^"]+)"/g)) {
    const urls = attr === "src" ? [value] : value.split(",").map((part) => part.trim().split(/\s+/)[0]);
    for (const url of urls) {
      if (!url.startsWith("/") || url.startsWith("/_next/")) continue;
      if (!existsSync(join(root, decodeURIComponent(url.split("?")[0])))) {
        problems.push(`${rel(file)}: bestand ontbreekt ${url}`);
      }
    }
  }

  for (const [tag] of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]*"[^>]*>/g)) {
    if (!/rel="[^"]*noopener[^"]*noreferrer[^"]*"/.test(tag)) {
      problems.push(`${rel(file)}: externe link zonder rel="noopener noreferrer": ${tag.slice(0, 120)}`);
    }
  }

  if (isProduction) {
    const placeholders = [...html.matchAll(/data-placeholder="([^"]+)"/g)].map((m) => m[1]);
    if (placeholders.length) {
      const counts = Object.entries(
        placeholders.reduce((acc, k) => ({ ...acc, [k]: (acc[k] ?? 0) + 1 }), {}),
      ).map(([k, n]) => `${n}× ${k}`);
      problems.push(`${rel(file)}: nog niet aangeleverd (${counts.join(", ")})`);
    }
    for (const phrase of ["voorbeeldprijs", "voorbeeldduur", "Voorbeeldversie", "data-photo-placeholder"]) {
      if (html.includes(phrase)) problems.push(`${rel(file)}: bevat "${phrase}"`);
    }
    if (/<meta name="robots" content="noindex/.test(html)) {
      problems.push(`${rel(file)}: staat op noindex in productie`);
    }
  }
}

const mode = isProduction ? "productie" : "preview";
if (problems.length) {
  console.error(`\ncheck-site (${mode}): ${problems.length} probleem/problemen in ${pages.size} pagina's:\n`);
  for (const p of problems) console.error("  - " + p);
  console.error("");
  process.exit(1);
}
console.log(`check-site (${mode}): ${pages.size} pagina's in orde.`);
