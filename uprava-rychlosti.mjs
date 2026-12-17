import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const appPath = "src/App.jsx";
let app = readFileSync(appPath, "utf8").replace(/\r\n/g, "\n");

function replaceOnce(source, from, to) {
  if (source.split(from).length !== 2) {
    throw new Error("Nenašiel som očakávaný blok: " + from.slice(0, 100));
  }
  return source.replace(from, () => to);
}

const pages = [
  "OApiterePage",
  "NasTimPage",
  "NaseVcelnicePage",
  "GrantyPage",
  "VzdelavaniePage",
  "UniverzitaLudskostiPage",
  "VzdelavanieNajmensichPage",
  "SvetovyDenVcielTrnavaPage",
  "VedaVyskumPage",
];

const output = new Map();
const stylesStart = app.indexOf("\nconst containerStyle = {");

if (stylesStart < 0 || app.includes("const ProjectRoute = lazy(")) {
  throw new Error("Súbor App.jsx už bol upravený alebo má inú štruktúru.");
}

const styles = app.slice(stylesStart).trimStart();

const styleNames = [...styles.matchAll(/^const (\w+) =/gm)]
  .map(m => m[1]);

output.set(
  "src/pageStyles.js",
  styles.replace(/^const /gm, "export const ")
);

function importsFor(source, from, module) {
  const names = from.filter(name =>
    new RegExp("\\b" + name + "\\b").test(source)
  );

  return names.length
    ? `import { ${names.join(", ")} } from "${module}";\n`
    : "";
}

app = app.slice(0, stylesStart);

for (const name of pages) {
  const functions = [
    ...app.matchAll(/^(?:export default )?function (\w+)\(/gm)
  ];

  const index = functions.findIndex(m => m[1] === name);

  if (index < 0 || index === functions.length - 1) {
    throw new Error("Nenašiel som komponent: " + name);
  }

  const start = functions[index].index;

  const end =
    app.lastIndexOf("\n}", functions[index + 1].index - 1) + 2;

  if (end <= start) {
    throw new Error("Neplatný blok: " + name);
  }

  const body = app.slice(start, end);

  let header =
    importsFor(
      body,
      ["useState", "useEffect", "useLayoutEffect", "useRef"],
      "react"
    ) +
    importsFor(
      body,
      ["Link", "useNavigate", "useLocation", "Navigate"],
      "react-router"
    ) +
    importsFor(body, styleNames, "../pageStyles.js");

  if (name === "NaseVcelnicePage") {
    header +=
      'import L from "leaflet";\nimport "leaflet/dist/leaflet.css";\n';
  }

  if (/\bPhotoGallery\b/.test(body)) {
    header +=
      'import PhotoGallery from "../components/PhotoGallery";\n';
  }

  if (/\bdalsieProjekty\b/.test(body)) {
    header +=
      'import { dalsieProjekty } from "../components/VzdelavacieProjekty";\n';
  }

  output.set(
    `src/pages/${name}.jsx`,
    header + "\nexport default " + body + "\n"
  );

  app = app.slice(0, start) + app.slice(end);
}

const oldImports = `import {
  useState,
  useLayoutEffect,
  useEffect,
  useRef,
} from "react";
import SEO from "./components/SEO";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import PhotoGallery from "./components/PhotoGallery";

import {
  dalsieProjekty,
  VzdelavaciProjektPage,
} from "./components/VzdelavacieProjekty";

import {
  GDPRPage,
  CookiesPage,
} from "./components/LegalPages";`;

app = replaceOnce(
  app,
  oldImports,
  `import { useState, useLayoutEffect, lazy, Suspense } from "react";
import SEO from "./components/SEO";
${importsFor(app, styleNames, "./pageStyles.js")}`
);

const routerEnd = '} from "react-router";';

const lazyImports = pages.map(name =>
  `const ${name} = lazy(() => import("./pages/${name}.jsx"));`
).join("\n");

app = replaceOnce(
  app,
  routerEnd,
  routerEnd + "\n\n" + lazyImports + `

const GDPRPage = lazy(() => import("./components/LegalPages").then(m => ({ default: m.GDPRPage })));
const CookiesPage = lazy(() => import("./components/LegalPages").then(m => ({ default: m.CookiesPage })));

const ProjectRoute = lazy(() => import("./components/VzdelavacieProjekty").then(m => ({
  default: function ProjectRoute({ pathname, fallback }) {
    const path = pathname.replace(/\\/+$/, "").toLowerCase();
    const projekt = m.dalsieProjekty.find(item => item.path.toLowerCase() === path);
    return projekt ? <m.VzdelavaciProjektPage projekt={projekt} /> : fallback;
  },
})));

function ProjectOrNotFound() {
  const { pathname } = useLocation();
  return <ProjectRoute pathname={pathname} fallback={<NotFoundPage />} />;
}

function RouteLoading() {
  return (
    <div role="status" style={{ textAlign: "center", padding: "60px 20px", minHeight: "40vh", color: "#805300" }}>
      Načítavam stránku…
    </div>
  );
}
`
);

const scrollMatch = app.match(
  /  \/\* AUTOMATICKÉ POSUNUTIE STRÁNKY \*\/[\s\S]*?(?=  \/\* ZATVORENIE MOBILNÉHO MENU \*\/)/
);

if (!scrollMatch) {
  throw new Error("Nenašiel som automatické posunutie stránky.");
}

app = replaceOnce(app, scrollMatch[0], "");

app = replaceOnce(
  app,
  "function RouteLoading() {",
  `function ScrollToRoute() {
  const location = useLocation();
${scrollMatch[0]}
  return null;
}

function RouteLoading() {`
);

const oldRoutes = `{dalsieProjekty.map((projekt) => (
  <Route
    key={projekt.path}
    path={projekt.path}
    element={
      <VzdelavaciProjektPage projekt={projekt} />
    }
  />
))}

        <Route path="*" element={<NotFoundPage />} />`;

app = replaceOnce(
  app,
  oldRoutes,
  '<Route path="*" element={<ProjectOrNotFound />} />'
);

app = replaceOnce(
  app,
  '      <Routes>',
  '      <Suspense fallback={<RouteLoading />}>\n      <Routes>'
);

app = replaceOnce(
  app,
  '      </Routes>',
  '      </Routes>\n      <ScrollToRoute />\n      </Suspense>'
);

for (const path of output.keys()) {
  if (existsSync(path)) {
    throw new Error("Súbor už existuje: " + path);
  }
}

// Až po úspešnej kontrole vytvoríme nové súbory a upravíme App.jsx.

mkdirSync("src/pages", { recursive: true });

for (const [path, content] of output) {
  writeFileSync(path, content, "utf8");
}

writeFileSync(appPath, app, "utf8");

console.log(
  "Hotovo: App.jsx, pageStyles.js a 9 podstránok v src/pages."
);