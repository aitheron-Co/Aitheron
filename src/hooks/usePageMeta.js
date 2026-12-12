import { useEffect, useLayoutEffect } from "react";
import { absoluteUrl } from "../seo.js";

// useLayoutEffect updates <head> before paint. On the server document is
// missing, so the prerender bundle uses useEffect, which does not run there.
const useClientLayoutEffect =
  typeof document !== "undefined" ? useLayoutEffect : useEffect;

function upsertMeta(attr, key, content) {
  const all = [...document.head.querySelectorAll(`meta[${attr}="${key}"]`)];
  if (!content) {
    all.forEach((el) => el.remove());
    return;
  }
  let el = all[0];
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
  all.slice(1).forEach((extra) => extra.remove());
}

function upsertLink(rel, href, hreflang) {
  const sel = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  const all = [...document.head.querySelectorAll(sel)].filter((el) =>
    hreflang ? true : !el.hasAttribute("hreflang")
  );
  if (!href) {
    all.forEach((el) => el.remove());
    return;
  }
  let el = all[0];
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
  all.slice(1).forEach((extra) => extra.remove());
}

export function usePageMeta(meta) {
  const { title, description, path, robots, indexable, lang = "en", alternates, keywords, imageAlt } = meta;

  useClientLayoutEffect(() => {
    document.documentElement.lang = lang;
    const url = indexable ? absoluteUrl(path) : null;
    const enUrl = indexable ? absoluteUrl(alternates.en) : null;
    const elUrl = indexable ? absoluteUrl(alternates.el) : null;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image:alt", imageAlt);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertLink("canonical", url);
    upsertLink("alternate", enUrl, "en");
    upsertLink("alternate", elUrl, "el");
    upsertLink("alternate", enUrl, "x-default");
  }, [title, description, path, robots, indexable, lang, alternates, keywords, imageAlt]);
}
