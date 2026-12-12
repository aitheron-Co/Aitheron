import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { indexablePages, notFoundMeta, absoluteUrl, OG_IMAGE } from "../src/seo.js";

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

function applyMeta(html, meta) {
  const url = meta.indexable ? absoluteUrl(meta.path) : null;
  let next = html;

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

  if (url) {
    const canonical = `<link rel="canonical" href="${escAttr(url)}" />`;
    const en = `<link rel="alternate" hreflang="en" href="${escAttr(url)}" />`;
    const xDefault = `<link rel="alternate" hreflang="x-default" href="${escAttr(url)}" />`;
    const ogUrl = `<meta property="og:url" content="${escAttr(url)}" />`;
    next = replaceTag(next, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, canonical, "canonical");
    next = replaceTag(next, /<link\s+rel="alternate"\s+hreflang="en"\s+href="[^"]*"\s*\/?>/, en, "hreflang en");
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
    next = removeTag(next, /\s*<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/);
    next = removeTag(next, /\s*<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/);
  }

  return next;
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
  if (/hreflang="el"/i.test(html)) throw new Error(`${meta.title}: el hreflang is still present`);
  if (!html.includes(marker)) throw new Error(`${meta.title}: prerendered body is missing "${marker}"`);
  if (meta.indexable) {
    const url = absoluteUrl(meta.path);
    if (!html.includes(`rel="canonical" href="${url}"`)) {
      throw new Error(`${meta.title}: canonical is not ${url}`);
    }
    if (!html.includes('hreflang="en"') || !html.includes('hreflang="x-default"')) {
      throw new Error(`${meta.title}: missing en or x-default hreflang`);
    }
  } else if (/rel="canonical"/i.test(html) || /name="robots" content="index,follow"/.test(html)) {
    throw new Error(`${meta.title}: not-found page is still indexable`);
  }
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
};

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
assertTextFile("sitemap.xml", indexablePages.map((meta) => `<loc>${absoluteUrl(meta.path)}</loc>`));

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
