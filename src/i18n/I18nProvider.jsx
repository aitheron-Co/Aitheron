import { useEffect, useLayoutEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { I18nContext, useI18n } from "./context.js";
import { localizePath } from "./locale.js";

const useIsoLayout = typeof document !== "undefined" ? useLayoutEffect : useEffect;

export function I18nProvider({ lang, children }) {
  useIsoLayout(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      localize: (to) => localizePath(to, lang),
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function LocaleLink({ to, ...rest }) {
  const { localize } = useI18n();
  const href = typeof to === "string" ? localize(to) : to;
  return <Link to={href} {...rest} />;
}
