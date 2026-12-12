import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { indexablePages, notFoundMeta, absoluteUrl, OG_IMAGE, homeJsonLd } from "../src/seo.js";

const root = process.cwd();
const dist = path.join(root, "dist");
const templatePath = path.join(dist, "index.html");
const template = fs.readFileSync(templatePath, "utf8");

const serverEntry = path.join(root, "dist-ssr", "entry-server.js");
const { render } = await import(pathToFileURL(serverEntry).href);

function escText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escAttr(value) {
  return escText(value).replaceAll('"', "&quot;");
}

function replaceTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Could not find ${label} in built index.html`);
  }
  return html.replace(pattern, replacement);
}

function removeTag(html, pattern) {
  return html.replace(pattern, "");
}

function applyJsonLd(html, lang) {
  const json = JSON.stringify(homeJsonLd(lang), null, 2).replace(/</g, "\\u003c");
  return replaceTag(
    html,
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n${json}\n    </script>`,
    "json-ld"
  );
}

function applyMeta(html, meta) {
  const url = meta.indexable ? absoluteUrl(meta.path) : null;
  const lang = meta.lang || "en";
  let next = html;

  next = replaceTag(next, /<html lang="[^"]*">/, `<html lang="${lang}">`, "html lang");

  next = replaceTag(
    next,
    /<title>[\s\S]*?<\/title>/,
    `<title>${escText(meta.title)}</title>`,
    "title"
  );

  next = replaceTag(
    next,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escAttr(meta.description)}" />`,
    "description"
  );

  next = replaceTag(
    next,
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${escAttr(meta.robots)}" />`,
    "robots"
  );

  next = replaceTag(
    next,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escAttr(meta.title)}" />`,
    "og:title"
  );

  next = replaceTag(
    next,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escAttr(meta.description)}" />`,
    "og:description"
  );

  next = replaceTag(
    next,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escAttr(meta.title)}" />`,
    "twitter:title"
  );

  next = replaceTag(
    next,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escAttr(meta.description)}" />`,
    "twitter:description"
  );

  if (meta.keywords) {
    next = replaceTag(
      next,
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/,
      `<meta name="keywords" content="${escAttr(meta.keywords)}" />`,
      "keywords"
    );
  }

  if (meta.imageAlt) {
    next = replaceTag(
      next,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${escAttr(meta.imageAlt)}" />`,
      "og:image:alt"
    );
  }

  if (url) {
    const enUrl = absoluteUrl(meta.alternates.en);
    const elUrl = absoluteUrl(meta.alternates.el);
    const canonical = `<link rel="canonical" href="${escAttr(url)}" />`;
    const en = `<link rel="alternate" hreflang="en" href="${escAttr(enUrl)}" />`;
    const el = `<link rel="alternate" hreflang="el" href="${escAttr(elUrl)}" />`;
    const xDefault = `<link rel="alternate" hreflang="x-default" href="${escAttr(enUrl)}" />`;
    const ogUrl = `<meta property="og:url" content="${escAttr(url)}" />`;
    next = replaceTag(next, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, canonical, "canonical");
    next = replaceTag(next, /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/, en, "hreflang en");
    next = replaceTag(next, /<link\s+rel="alternate"\s+hreflang="el"\s+href="[^"]*"\s*\/?>/, el, "hreflang el");
    next = replaceTag(
      next,
      /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
      xDefault,
      "hreflang x-default"
    );
    next = replaceTag(next, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, ogUrl, "og:url");
  } else {
    next = removeTag(next, /\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/);
    next = removeTag(next, /\s*<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/);
    next = removeTag(next, /\s*<link\s+rel="alternate"\s+hreflang="el"\s+href="[^"]*"\s*\/?>/);
    next = removeTag(next, /\s*<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/);
    next = removeTag(next, /\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/);
  }

  return applyJsonLd(next, lang);
}

function injectBody(html, url) {
  const body = render(url);
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error("Built index.html is missing <div id=\"root\"></div>");
  }
  return html.replace(placeholder, `<div id="root">${body}</div>`);
}

function assertPage(html, meta, marker) {
  const heads = html.match(/<head[\s>]/gi) ?? [];
  const headEnds = html.match(/<\/head>/gi) ?? [];
  const titles = html.match(/<title[\s>]/gi) ?? [];
  const descriptions = html.match(/<meta\s+name="description"/gi) ?? [];
  if (heads.length !== 1 || headEnds.length !== 1) {
    throw new Error(`${meta.title}: expected one head, found ${heads.length}/${headEnds.length}`);
  }
  if (titles.length !== 1) throw new Error(`${meta.title}: expected one title, found ${titles.length}`);
  if (descriptions.length !== 1) {
    throw new Error(`${meta.title}: expected one description, found ${descriptions.length}`);
  }
  if (!html.includes(`<html lang="${meta.lang || "en"}">`)) {
    throw new Error(`${meta.title}: html lang is not ${meta.lang || "en"}`);
  }
  if (!html.includes(marker)) throw new Error(`${meta.title}: prerendered body is missing "${marker}"`);
  if (meta.indexable) {
    const url = absoluteUrl(meta.path);
    const enUrl = absoluteUrl(meta.alternates.en);
    const elUrl = absoluteUrl(meta.alternates.el);
    if (!html.includes(`rel="canonical" href="${url}"`)) {
      throw new Error(`${meta.title}: canonical is not ${url}`);
    }
    if (!html.includes(`hreflang="en" href="${enUrl}"`)) {
      throw new Error(`${meta.title}: en hreflang is not ${enUrl}`);
    }
    if (!html.includes(`hreflang="el" href="${elUrl}"`)) {
      throw new Error(`${meta.title}: el hreflang is not ${elUrl}`);
    }
    if (!html.includes(`hreflang="x-default" href="${enUrl}"`)) {
      throw new Error(`${meta.title}: x-default hreflang is not ${enUrl}`);
    }
    if (!html.includes(`"inLanguage": "${meta.lang}"`) && !html.includes(`"inLanguage":"${meta.lang}"`)) {
      throw new Error(`${meta.title}: JSON-LD inLanguage is not ${meta.lang}`);
    }
  } else if (/rel="canonical"/i.test(html) || /name="robots" content="index,follow"/.test(html)) {
    throw new Error(`${meta.title}: not-found page is still indexable`);
  }
  assertClean(html, meta);
  if (!html.includes(`content="${meta.robots}"`)) {
    throw new Error(`${meta.title}: robots meta is not ${meta.robots}`);
  }
}

function writePage(meta, url, marker) {
  const html = injectBody(applyMeta(template, meta), url);
  assertPage(html, meta, marker);
  const out =
    meta.path && meta.path !== "/"
      ? path.join(dist, meta.path.slice(1), "index.html")
      : templatePath;
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerendered ${url} -> ${path.relative(root, out)}`);
}

const markers = {
  "/": "Oracle, SQL Server and DB2",
  "/services/oracle-dba": "Jasper reporting integration",
  "/services/sql-server-dba": "Always On availability groups",
  "/services/db2-dba": "DB2 LUW administration",
  "/services/database-health-check": "prioritized recommendations",
  "/services/azure": "Microsoft Azure",
  "/services/aws": "AWS Data",
  "/services/confluent": "Confluent",
  "/case-studies": "Selected case studies",
  "/case-studies/shipping-agency-oracle-platform": "What AITHERON did",
  "/case-studies/sap-oracle-data-guard-dr": "What AITHERON does",
  "/case-studies/db2-hadr-tsamp-bank": "What AITHERON did",
  "/el": "εταιρεία συμβούλων Oracle, SQL Server και DB2",
  "/el/services/oracle-dba": "Ενσωμάτωση αναφορών Jasper",
  "/el/services/sql-server-dba": "Ομάδες διαθεσιμότητας Always On",
  "/el/services/db2-dba": "Αυτοματοποιημένο failover με TSAMP",
  "/el/services/database-health-check": "ιεραρχημένες συστάσεις",
  "/el/services/azure": "Εκσυγχρονισμός περιβάλλοντος δεδομένων",
  "/el/services/aws": "Σύγχρονη πλατφόρμα δεδομένων στο AWS",
  "/el/services/confluent": "Σύντομο διάγραμμα Kafka",
  "/el/case-studies": "Πλατφόρμα εφαρμογών Oracle για όμιλο ναυτιλιακών πρακτορείων",
  "/el/case-studies/shipping-agency-oracle-platform": "Η πρόκληση",
  "/el/case-studies/sap-oracle-data-guard-dr": "Τι κάνει η AITHERON",
  "/el/case-studies/db2-hadr-tsamp-bank": "Αυτοματισμός συμπλέγματος TSAMP",
};

const forbidden = [
  "Alexander Christodoulou",
  "George Gkotsis",
  "InTTrust",
  "NEWERAIT",
  "NEWGEN",
  "Modern Freight",
  "Bank of Cyprus",
];

const forbiddenWords = ["GAC", "Sparkle", "Sarantis", "BDS", "Evergreen"];

const englishUiOnGreek = [
  "Book a free 30-minute call",
  "Book a Call",
  "Book a call",
  "All rights reserved",
  "Case Studies",
  "Back to Aitheron",
  "What's included",
  "Who it's for",
  "How We Engage",
  "Get a Proposal",
  "Explore Services",
  "Read the case study",
  "Privacy Policy",
  "What AITHERON did",
  "What AITHERON does",
  "The challenge",
  "Tech stack",
  "Business inquiries",
  "Request a Proposal",
  "Page not found",
  "Back to Home",
  "View service",
  "Why Us",
  "Accept analytics",
];

function assertClean(html, meta) {
  for (const name of forbidden) {
    if (html.includes(name)) throw new Error(`${meta.path ?? meta.title}: contains forbidden name ${name}`);
  }
  for (const word of forbiddenWords) {
    const pattern = new RegExp(`\\b${word}\\b`);
    if (pattern.test(html)) throw new Error(`${meta.path ?? meta.title}: contains forbidden name ${word}`);
  }
  if (html.includes("Db2")) throw new Error(`${meta.path ?? meta.title}: contains "Db2"; use DB2`);
  if (/lorem/i.test(html)) throw new Error(`${meta.path ?? meta.title}: contains lorem`);
  if (/\bTODO\b/.test(html)) throw new Error(`${meta.path ?? meta.title}: contains TODO`);
  if (meta.lang === "el") {
    for (const phrase of englishUiOnGreek) {
      if (html.includes(phrase)) throw new Error(`${meta.path}: Greek page still contains "${phrase}"`);
    }
    if (html.includes("Κλείστε") === false && meta.indexable) {
      throw new Error(`${meta.path}: Greek page is missing a Greek call-to-action`);
    }
  }
  if (meta.lang === "en" && html.includes("Κλείστε")) {
    throw new Error(`${meta.path ?? meta.title}: English page contains Greek CTA text`);
  }
}

for (const meta of indexablePages) {
  writePage(meta, meta.path, markers[meta.path]);
}

const notFoundHtml = injectBody(applyMeta(template, notFoundMeta), "/this-page-does-not-exist");
assertPage(notFoundHtml, notFoundMeta, "Page not found");
fs.writeFileSync(path.join(dist, "404.html"), notFoundHtml);
console.log("prerendered /404.html");

function assertTextFile(rel, needles) {
  const file = path.join(dist, rel);
  const text = fs.readFileSync(file, "utf8");
  for (const needle of needles) {
    if (!text.includes(needle)) throw new Error(`${rel} is missing ${needle}`);
  }
}

assertTextFile("robots.txt", [
  "User-agent: *",
  "Allow: /",
  "Sitemap: https://www.aitheron.gr/sitemap.xml",
]);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${indexablePages.map((meta) => {
  const loc = absoluteUrl(meta.path);
  const en = absoluteUrl(meta.alternates.en);
  const el = absoluteUrl(meta.alternates.el);
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="el" href="${el}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`;
}).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);
assertTextFile("sitemap.xml", indexablePages.map((meta) => `<loc>${absoluteUrl(meta.path)}</loc>`));
console.log(`greek routes: ${indexablePages.filter((meta) => meta.lang === "el").length}`);

function jpegSize(buf) {
  if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("banner.jpg is not a JPEG");
  let i = 2;
  while (i < buf.length - 8) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0xd9) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error("banner.jpg has no JPEG frame header");
}

function pngSize(buf) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(sig)) throw new Error("expected a PNG");
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

const banner = fs.readFileSync(path.join(dist, "images", "banner.jpg"));
const bannerSize = jpegSize(banner);
if (banner.length > 200 * 1024) {
  throw new Error(`banner.jpg is ${banner.length} bytes; limit is 200 KB`);
}
if (bannerSize.width !== Number(OG_IMAGE.width) || bannerSize.height !== Number(OG_IMAGE.height)) {
  throw new Error(`banner.jpg is ${bannerSize.width}x${bannerSize.height}, expected 1200x630`);
}

const favicon32 = pngSize(fs.readFileSync(path.join(dist, "favicon-32.png")));
if (favicon32.width !== 32 || favicon32.height !== 32) {
  throw new Error(`favicon-32.png is ${favicon32.width}x${favicon32.height}`);
}

const apple = pngSize(fs.readFileSync(path.join(dist, "apple-touch-icon.png")));
if (apple.width !== 180 || apple.height !== 180) {
  throw new Error(`apple-touch-icon.png is ${apple.width}x${apple.height}`);
}

const ico = fs.readFileSync(path.join(dist, "favicon.ico"));
if (ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1) {
  throw new Error("favicon.ico is not an ICO file");
}

const home = fs.readFileSync(templatePath, "utf8");
if (!home.includes('href="/favicon.ico"') || !home.includes('href="/favicon-32.png"') || !home.includes('sizes="32x32"')) {
  throw new Error("Homepage head is missing the favicon links");
}
if (!home.includes('content="1200"') || !home.includes('content="630"') || !home.includes('og:image:type" content="image/jpeg"')) {
  throw new Error("Homepage head is missing the corrected Open Graph image tags");
}

console.log(
  `assets ok: banner.jpg ${bannerSize.width}x${bannerSize.height} ${(banner.length / 1024).toFixed(0)} KB`
);
