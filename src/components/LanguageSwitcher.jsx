import { Link, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/context.js";
import { pathForLang } from "../i18n/locale.js";
import { ui } from "../i18n/ui.js";

export default function LanguageSwitcher({ className = "" }) {
  const { lang } = useI18n();
  const { pathname, search, hash } = useLocation();
  const suffix = `${search}${hash}`;
  const enTo = `${pathForLang(pathname, "en")}${suffix}`;
  const elTo = `${pathForLang(pathname, "el")}${suffix}`;

  function item(to, code, text, active) {
    return (
      <Link
        to={to}
        hrefLang={code}
        lang={code}
        aria-current={active ? "page" : undefined}
        className={`rounded px-1 py-0.5 ${active ? "font-semibold text-yellow-300" : "text-white/70 hover:text-yellow-300"}`}
      >
        {text}
      </Link>
    );
  }

  return (
    <nav
      aria-label={ui[lang].language}
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-1.5 py-1 text-xs ring-1 ring-white/15 ${className}`}
    >
      {item(enTo, "en", "EN", lang === "en")}
      <span className="px-0.5 text-white/35" aria-hidden="true">/</span>
      {item(elTo, "el", "ΕΛ", lang === "el")}
    </nav>
  );
}
