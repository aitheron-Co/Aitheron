import { useParams } from "react-router-dom";
import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import HealthCheckFaq from "../components/HealthCheckFaq.jsx";
import JsonLd from "../components/JsonLd.jsx";
import { CASE_STUDIES_PATH, caseStudyPath, getCaseStudies } from "../data/caseStudies.js";
import { getDbaService, serviceJsonLd } from "../data/dbaServices.js";
import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { getNotFoundMeta, getServiceMeta } from "../seo.js";
import NotFound from "./NotFound.jsx";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

const bookClass =
  "inline-flex rounded-xl bg-yellow-500 px-6 py-3 text-base font-semibold text-black hover:bg-yellow-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

function BulletList({ items }) {
  return (
    <ul className="mt-4 space-y-2 text-sm text-white/80">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DbaServicePage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const copy = ui[lang];
  const service = getDbaService(slug, lang);
  usePageMeta(service ? getServiceMeta(service.slug, lang) : getNotFoundMeta(lang));

  if (!service) return <NotFound />;

  const studies = getCaseStudies(lang);
  const related = service.caseStudySlugs
    .map((studySlug) => studies.find((study) => study.slug === studySlug))
    .filter(Boolean);

  return (
    <CaseStudyChrome>
      {(openCalendly) => (
        <article>
          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">{copy.services}</p>
            <h1 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">{service.headline}</h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">{service.intro}</p>
          </header>

          <section className="mt-10 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10" aria-labelledby="included-heading">
            <h2 id="included-heading" className="text-2xl font-bold text-yellow-400">{copy.included}</h2>
            <BulletList items={service.included} />
          </section>

          <section className="mt-10" aria-labelledby="audience-heading">
            <h2 id="audience-heading" className="text-2xl font-bold text-yellow-400">{copy.audience}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">{service.audience.lead}</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {service.audience.groups.map((group) => (
                <li
                  key={group.name}
                  className={
                    group.primary
                      ? "rounded-2xl bg-yellow-600/10 p-4 font-medium text-white ring-1 ring-yellow-500/40"
                      : "rounded-2xl bg-white/5 p-4 text-white/80 ring-1 ring-white/10"
                  }
                >
                  {group.name}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10" aria-labelledby="engagement-heading">
            <h2 id="engagement-heading" className="text-2xl font-bold text-yellow-400">{copy.engagement}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-white/80">
              {service.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="mt-10" aria-labelledby="case-studies-heading">
            <h2 id="case-studies-heading" className="text-2xl font-bold text-yellow-400">{copy.caseStudiesFooter}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">{service.caseStudyIntro}</p>
            {related.length > 0 && (
              <ul className="mt-6 grid gap-4">
                {related.map((study) => (
                  <li key={study.slug}>
                    <article className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                      <p className="text-xs uppercase tracking-widest text-yellow-300">{study.category}</p>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        <LocaleLink
                          to={caseStudyPath(study.slug)}
                          className={`rounded text-yellow-300 hover:text-yellow-200 ${focusRing}`}
                        >
                          {study.title}
                        </LocaleLink>
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-white/80">{study.summary}</p>
                    </article>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4">
              <LocaleLink to={CASE_STUDIES_PATH} className={`text-sm font-semibold text-yellow-300 hover:text-yellow-200 ${focusRing}`}>
                {copy.allCaseStudies}
              </LocaleLink>
            </p>
          </section>

          {service.faq && (
            <section className="mt-10" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl font-bold text-yellow-400">{copy.questions}</h2>
              <HealthCheckFaq />
            </section>
          )}

          <section className="mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
            <h2 className="text-xl font-semibold text-yellow-300">{copy.talkWith}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">{copy.firstCall}</p>
            <a
              href="https://calendly.com/aitheron/new-meeting"
              onClick={openCalendly}
              className={`mt-5 ${bookClass}`}
            >
              {copy.bookFree}
            </a>
          </section>

          <JsonLd data={serviceJsonLd(service, lang)} />
        </article>
      )}
    </CaseStudyChrome>
  );
}
