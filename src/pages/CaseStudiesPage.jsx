import { Link } from "react-router-dom";
import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import { caseStudies, caseStudyPath } from "../data/caseStudies.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { caseStudiesMeta } from "../seo.js";

export default function CaseStudiesPage() {
  usePageMeta(caseStudiesMeta);

  return (
    <CaseStudyChrome>
      {(openCalendly) => (
        <>
          <header className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">Work</p>
            <h1 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">Case Studies</h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Selected case studies from AITHERON. The engagement below is described without naming the client.
            </p>
          </header>

          <ul className="mt-10 grid gap-6">
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <article className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                  <h2 className="text-xl font-semibold text-white">
                    <Link
                      to={caseStudyPath(study.slug)}
                      className="rounded text-yellow-300 hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                    >
                      {study.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/80">{study.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                    {study.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-neutral-900 px-3 py-1 text-sm text-white ring-1 ring-yellow-400/60"
                      >
                        {item}
                      </li>
                    ))}
                    <li className="rounded-full border border-dashed border-yellow-300 px-3 py-1 text-sm text-yellow-100">
                      {study.nextPhase} · next phase
                    </li>
                  </ul>
                  <Link
                    to={caseStudyPath(study.slug)}
                    className="mt-5 inline-block rounded text-sm font-semibold text-yellow-300 hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
                  >
                    Read the case study
                  </Link>
                </article>
              </li>
            ))}
          </ul>

          <section className="mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
            <h2 className="text-xl font-semibold text-yellow-300">Talk through an Oracle platform</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">
              Book a call if you want to discuss Oracle APEX, ORDS, or Oracle Database work with AITHERON.
            </p>
            <button
              type="button"
              onClick={openCalendly}
              className="mt-5 rounded-xl bg-yellow-500/20 px-6 py-3 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              Book a Call
            </button>
          </section>
        </>
      )}
    </CaseStudyChrome>
  );
}
