import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  seoPages,
  getSEO,
  getMetaTags,
  SITE_URL
} from "./src/seoData.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderSEO(template, pathname) {
  const seo = getSEO(pathname);

  let html = template.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );

  const tags = getMetaTags(seo);

  // Nahradí iba metadáta spravované komponentom SEO.
  // Ostatné údaje zostanú nezmenené.

  for (const [attribute, key] of tags) {
    const escapedKey = key.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const pattern = new RegExp(
      `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapedKey}["'])[^>]*>\\s*`,
      "gi"
    );

    html = html.replace(pattern, "");
  }

  html = html.replace(
    /<link\b(?=[^>]*\brel\s*=\s*["']canonical["'])[^>]*>\s*/gi,
    ""
  );

  const head = tags
    .filter(([, , content]) => content != null)
    .map(
      ([attribute, key, content]) =>
        `    <meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(content)}" />`
    );

  if (seo.canonical) {
    head.push(
      `    <link rel="canonical" href="${escapeHtml(seo.canonical)}" />`
    );
  }

  if (!/<\/head>/i.test(html)) {
    throw new Error(
      "SEO: v index.html chýba ukončenie hlavičky."
    );
  }

  return html.replace(
    /<\/head>/i,
    `${head.join("\n")}\n  </head>`
  );
}

function staticSEO() {
  let config;

  return {
    name: "apitera-static-seo",
    apply: "build",

    configResolved(resolved) {
      config = resolved;
    },

    async closeBundle() {
      const outDir = resolve(
        config.root,
        config.build.outDir
      );

      const template = await readFile(
        resolve(outDir, "index.html"),
        "utf8"
      );

      // Kontrola zhody SEO údajov so sitemap.xml.

      const sitemap = await readFile(
        resolve(config.root, "public", "sitemap.xml"),
        "utf8"
      );

      const sitemapPaths = [
        ...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)
      ].map(([, value]) => {
        const url = new URL(value.trim());

        if (url.origin !== SITE_URL) {
          throw new Error(
            `SEO: nesprávna doména v sitemap.xml: ${value}`
          );
        }

        return url.pathname.replace(/\/+$/, "") || "/";
      });

      const pages = Object.keys(seoPages);

      const missing = sitemapPaths.filter(
        path => !Object.hasOwn(seoPages, path)
      );

      const extra = pages.filter(
        path => !sitemapPaths.includes(path)
      );

      if (missing.length || extra.length) {
        throw new Error(
          `SEO a sitemap.xml nie sú zhodné. Chýba SEO: ${missing.join(", ") || "nič"}; chýba v sitemap: ${extra.join(", ") || "nič"}.`
        );
      }

      // Vytvorenie HTML súborov pre jednotlivé podstránky.

      for (const pathname of pages) {
        if (
          pathname !== "/" &&
          !/^\/[a-z0-9-]+$/.test(pathname)
        ) {
          throw new Error(
            `SEO: nepodporovaná cesta ${pathname}`
          );
        }

        const file =
          pathname === "/"
            ? "index.html"
            : `${pathname.slice(1)}.html`;

        await writeFile(
          resolve(outDir, file),
          renderSEO(template, pathname),
          "utf8"
        );
      }

      // Vytvorenie HTML pre chybovú stránku 404.

      await writeFile(
        resolve(outDir, "404.html"),
        renderSEO(template, "/404"),
        "utf8"
      );

      console.log(
        `SEO: vytvorených ${pages.length} HTML stránok a stránka 404.`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), staticSEO()],
});