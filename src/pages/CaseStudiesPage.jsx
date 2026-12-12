import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import { caseStudyPath, getCaseStudies } from "../data/caseStudies.js";
import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { getCaseStudiesMeta } from "../seo.js";

export default function CaseStudiesPage() {
  const { lang } = useI18n();
  const copy = ui[lang];
  usePageMeta(getCaseStudiesMeta(lang));
  const studies = getCaseStudies(lang);

  return (
    <CaseStudyChrome>
      {(openCalendly) => (
        <>
          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">{copy.work}</p>
            <h1 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">{copy.caseStudiesFooter}</h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">{copy.selectedCaseStudies}</p>
          </header>

          <ul className="mt-10 grid gap-6">
            {studies.map((study) => (
              <li key={study.slug}>
                <article className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                  <h2 className="text-xl font-semibold text-white">
                    <LocaleLink
                      to={caseStudyPath(study.slug)}
                      className="rounded text-yellow-300 hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                    >
                      {study.title}
                    </LocaleLink>
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">{study.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={copy.technologies}>
                    {study.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-neutral-900 px-3 py-1 text-sm text-white ring-1 ring-yellow-400/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <LocaleLink
                    to={caseStudyPath(study.slug)}
                    className="mt-5 inline-block rounded text-sm font-semibold text-yellow-300 hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                  >
                    {copy.readCaseStudy}
                  </LocaleLink>
                </article>
              </li>
            ))}
          </ul>

          <section className="mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
            <h2 className="text-xl font-semibold text-yellow-300">{copy.caseStudiesTalkTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">{copy.caseStudiesTalkBody}</p>
            <button
              type="button"
              onClick={openCalendly}
              className="mt-5 rounded-xl bg-yellow-500/20 px-6 py-3 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              {copy.bookCallTitle}
            </button>
          </section>
        </>
      )}
    </CaseStudyChrome>
  );
}
