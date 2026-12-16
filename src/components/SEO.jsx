import { useEffect } from "react";
import { useLocation } from "react-router";
import { getSEO, getMetaTags } from "../seoData.js";

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (content == null) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSEO(pathname);
    document.title = seo.title;

    let canonical = document.head.querySelector(
      'link[rel="canonical"]'
    );

    if (seo.canonical) {
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
      }

      canonical.setAttribute("href", seo.canonical);
    } else {
      canonical?.remove();
    }

    for (const [attribute, key, content] of getMetaTags(seo)) {
      setMeta(attribute, key, content);
    }
  }, [pathname]);

  return null;
}