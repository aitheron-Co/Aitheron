// English stays at the current paths. Greek uses the same path under /el.

export function stripLocale(pathname) {
  if (!pathname || pathname === "/") return "/";
  if (pathname === "/el") return "/";
  if (pathname.startsWith("/el/")) return pathname.slice(3) || "/";
  return pathname;
}

export function pathForLang(pathname, lang) {
  const bare = stripLocale(pathname);
  if (lang === "el") return bare === "/" ? "/el" : `/el${bare}`;
  return bare;
}

export function localizePath(to, lang) {
  if (typeof to !== "string" || to.length === 0) return to;
  if (/^[a-z][a-z0-9+.-]*:/i.test(to) || to.startsWith("//")) return to;
  if (to.startsWith("#")) return to;

  const hashAt = to.indexOf("#");
  const beforeHash = hashAt >= 0 ? to.slice(0, hashAt) : to;
  const hash = hashAt >= 0 ? to.slice(hashAt) : "";
  const queryAt = beforeHash.indexOf("?");
  const pathname = queryAt >= 0 ? beforeHash.slice(0, queryAt) : beforeHash;
  const search = queryAt >= 0 ? beforeHash.slice(queryAt) : "";
  const prefix = pathForLang(pathname === "" ? "/" : pathname, lang);
  return `${prefix}${search}${hash}`;
}
