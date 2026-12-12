import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";
import { getNotFoundMeta } from "../seo.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

export default function NotFound() {
  const { lang } = useI18n();
  const copy = ui[lang];
  usePageMeta(getNotFoundMeta(lang));

  return (
    <div className="min-h-screen bg-black text-white grid place-items-center p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-yellow-400">{copy.pageNotFound}</h1>
        <p className="mt-3 text-white/80">{copy.pageNotFoundBody}</p>
        <LocaleLink to="/" className="mt-6 inline-block text-yellow-400 underline">
          {copy.backHome}
        </LocaleLink>
      </div>
    </div>
  );
}
