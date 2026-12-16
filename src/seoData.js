/* Spoločné SEO údaje pre React aj produkčné HTML. */

export const SITE_URL = "https://www.apitera.sk";

export const seoPages = {
  "/": {
    title: "Apitera – Včelárstvom spájame ľudí, prírodu a poznanie",
    description:
      "Občianske združenie Apitera. Včelárstvo, environmentálne vzdelávanie, apiterapia, vedecká činnosť a ochrana prírody.",
  },

  "/o-apitere": {
    title: "O Apitere – Naše korene a poslanie | Apitera",
    description:
      "Príbeh občianskeho združenia Apitera, ktoré vyrástlo z viacgeneračnej rodinnej tradície včelárenia.",
  },

  "/nas-tim": {
    title: "Náš tím | Apitera",
    description:
      "Spoznajte členov občianskeho združenia Apitera a ich odbornú, pedagogickú a včelársku činnosť.",
  },

  "/nase-vcelnice": {
    title: "Naše včelnice – Brestovany a Dolné Lovčice | Apitera",
    description:
      "Spoznajte naše včelnice v Brestovanoch a Dolných Lovčiciach, včelársku prax a život včiel.",
  },

  "/vzdelavanie": {
    title: "Včelárske a environmentálne vzdelávanie | Apitera",
    description:
      "Vzdelávacie aktivity, workshopy a projekt Včely ľuďom pre deti, študentov, seniorov a širokú verejnosť.",
  },

  "/veda-a-vyskum": {
    title: "Veda, výskum a apiterapia | Apitera",
    description:
      "Vedecké publikácie, odborné poznatky a výskumné aktivity zamerané na včelárstvo a apiterapiu.",
  },

  "/granty": {
    title: "Granty a podporené projekty | Apitera",
    description:
      "Grantové projekty občianskeho združenia Apitera vrátane projektu Včely ľuďom podporeného Nadáciou VÚB.",
  },

  "/univerzita-ludskosti-v-zavare": {
    title: "Univerzita ľudskosti v Zavare | Apitera",
    description:
      "Včelárske vzdelávanie a spoločné aktivity v Zavare v rámci projektu Včely ľuďom.",
  },

  "/vcelarske-vzdelavanie-pre-najmensich-v-bratislave": {
    title: "Včelárske vzdelávanie v Bratislave | Apitera",
    description:
      "Spoznávanie sveta včiel prostredníctvom vzdelávacích aktivít pre najmenších v Bratislave.",
  },

  "/svetovy-den-vciel-v-trnave": {
    title: "Svetový deň včiel – SOŠ Trnava | Apitera",
    description:
      "Svetový deň včiel so stredoškolákmi v Trnave, 20. mája 2026. Vzdelávanie o včelách a ochrane prírody.",
  },

  "/svet-vciel-v-modre": {
    title: "Celá škola objavovala svet včiel v Modre | Apitera",
    description:
      "Environmentálne vzdelávanie a objavovanie života včiel so žiakmi v Modre.",
  },

  "/vcelie-tance-v-modranke": {
    title: "Od včelích tancov ku kvitnúcej lúke | Apitera",
    description:
      "Vzdelávacie podujatie v Modranke zamerané na včely, opeľovanie a biodiverzitu.",
  },

  "/vcelarsky-tyzden-v-brestovanoch": {
    title: "Včelársky týždeň v Brestovanoch | Apitera",
    description:
      "Včelárske a environmentálne vzdelávanie v Brestovanoch v rámci projektu Včely ľuďom.",
  },

  "/svet-vciel-v-kniznici-v-trnave": {
    title: "Svet včiel v knižničnej záhrade v Trnave | Apitera",
    description:
      "Vzdelávacie stretnutie venované včelám a prírode v knižničnej záhrade v Trnave.",
  },

  "/svet-vciel-so-seniormi-v-trnave": {
    title: "Svet včiel so seniormi v Trnave | Apitera",
    description:
      "Spoločné vzdelávanie seniorov o včelách, prírode a význame včelárstva.",
  },

  "/vceli-svet-na-vancurovej-v-trnave": {
    title: "Za tajomstvami včelieho sveta v Trnave | Apitera",
    description:
      "Vzdelávacie aktivity o živote včiel na Vančurovej ulici v Trnave.",
  },

  "/vcelarstvo-v-topolcanoch": {
    title: "Včelárstvo pod lupou v Topoľčanoch | Apitera",
    description:
      "Odborné včelárske vzdelávanie budúcich odborníkov v Topoľčanoch.",
  },

  "/mali-vcelari-v-zavare": {
    title: "Veľké objavy malých včelárov v Zavare | Apitera",
    description:
      "Spoznávanie života včiel a prírody prostredníctvom vzdelávacích aktivít pre deti v Zavare.",
  },

  "/finale-projektu-v-strkovci": {
    title: "Finále projektu Včely ľuďom v Štrkovci | Apitera",
    description:
      "Záverečné podujatie projektu Včely ľuďom v Štrkovci, 28. septembra 2026.",
  },

  "/ochrana-osobnych-udajov": {
    title: "Ochrana osobných údajov – GDPR | Apitera",
    description:
      "Informácie o spracúvaní a ochrane osobných údajov občianskym združením Apitera.",
  },

  "/cookies": {
    title: "Informácie o cookies | Apitera",
    description:
      "Informácie o cookies, externých službách a technológiách používaných na webovej stránke Apitera.",
  },
};

const articlePaths = new Set([
  "/univerzita-ludskosti-v-zavare",
  "/vcelarske-vzdelavanie-pre-najmensich-v-bratislave",
  "/svetovy-den-vciel-v-trnave",
  "/svet-vciel-v-modre",
  "/vcelie-tance-v-modranke",
  "/vcelarsky-tyzden-v-brestovanoch",
  "/svet-vciel-v-kniznici-v-trnave",
  "/svet-vciel-so-seniormi-v-trnave",
  "/vceli-svet-na-vancurovej-v-trnave",
  "/vcelarstvo-v-topolcanoch",
  "/mali-vcelari-v-zavare",
  "/finale-projektu-v-strkovci",
]);

export function getSEO(pathname) {
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const path = cleanPath === "/o-nas" ? "/o-apitere" : cleanPath;

  const known = Object.hasOwn(seoPages, path);

  const page = known ? seoPages[path] : {
    title: "Stránka sa nenašla | Apitera",
    description: "Požadovaná stránka nie je dostupná.",
  };

  return {
    ...page,
    canonical: known ? SITE_URL + path : null,
    robots: known ? "index, follow" : "noindex, follow",
    type: known && articlePaths.has(path) ? "article" : "website",
    image: SITE_URL + "/og-image.jpg",
  };
}

export function getMetaTags(seo) {
  return [
    ["name", "description", seo.description],
    ["name", "robots", seo.robots],
    ["property", "og:type", seo.type],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["property", "og:url", seo.canonical],
    ["property", "og:image", seo.image],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
    ["name", "twitter:image", seo.image],
  ];
}