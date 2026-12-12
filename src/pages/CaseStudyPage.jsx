import { useParams } from "react-router-dom";
import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import ReplicationPairDiagram from "../components/ReplicationPairDiagram.jsx";
import ShippingPlatformDiagram from "../components/ShippingPlatformDiagram.jsx";
import { getCaseStudies } from "../data/caseStudies.js";
import { getCaseStudyContent } from "../data/caseStudyContent.js";
import { shippingCaseStudy } from "../data/shippingCaseStudy.js";
import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { caseStudyMetas, getCaseStudyMeta, getNotFoundMeta } from "../seo.js";
import NotFound from "./NotFound.jsx";

const SHIPPING_SLUG = "shipping-agency-oracle-platform";
const focus =
  "rounded hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";
const pill =
  "rounded-full bg-white/5 px-3 py-1.5 text-sm text-white ring-1 ring-white/15 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

function PageNav({ sections, label }) {
  return (
    <nav aria-label={label} className="mt-6 flex flex-wrap gap-2">
      {sections.map((section) => (
        <a key={section.href} href={section.href} className={pill}>
          {section.label}
        </a>
      ))}
    </nav>
  );
}

function Bullets({ items }) {
  return (
    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/80">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function sectionsFor(copy, { challenge = false } = {}) {
  return [
    { href: "#overview", label: copy.overview },
    ...(challenge ? [{ href: "#challenge", label: copy.challenge }] : []),
    { href: "#architecture", label: copy.architecture },
    { href: "#delivery", label: copy.whatWeDid },
    { href: "#stack", label: copy.techStack },
    { href: "#delivers", label: copy.whatItDelivers },
    { href: "#book", label: copy.bookCall },
  ];
}

function ShippingAgencyCaseStudy({ openCalendly, study, copy, t }) {
  return (
    <article>
      <header id="overview" className="scroll-mt-40 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">
          <LocaleLink to="/case-studies" className={focus}>{t.caseStudiesFooter}</LocaleLink>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-white/80">{copy.lead.join(" ")}</p>
      </header>

      <PageNav sections={sectionsFor(t, { challenge: true })} label={t.onThisPage} />

      <section id="challenge" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">{copy.challengeTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">{copy.challenge}</p>
      </section>

      <section id="architecture" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">{copy.architectureTitle}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/80">{copy.architectureIntro}</p>
        <div className="mt-6">
          <ShippingPlatformDiagram copy={copy.diagram} />
        </div>
        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          {copy.tiers.map((tier) => (
            <div key={tier.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <dt className="font-semibold text-yellow-300">{tier.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">{tier.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="delivery" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">{copy.didTitle}</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">{copy.didIntro}</p>
        <Bullets items={copy.did} />
      </section>

      <section id="stack" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">{t.techStack}</h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.technologies}>
          {study.stack.map((item) => (
            <li key={item} className="rounded-full bg-neutral-900 px-3 py-1.5 text-sm text-white ring-1 ring-yellow-400/70">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="delivers" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">{t.deliversHeading}</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">{copy.deliversIntro}</p>
        <Bullets items={copy.delivers} />
      </section>

      <section id="book" className="scroll-mt-40 mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
        <h2 className="text-2xl font-bold text-yellow-400">{copy.bookHeading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/80">{copy.bookText}</p>
        <button
          type="button"
          onClick={openCalendly}
          className="mt-6 rounded-xl bg-yellow-500/20 px-6 py-3 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
        >
          {t.bookCallTitle}
        </button>
      </section>
    </article>
  );
}

function SharedLayoutCaseStudy({ study, content, openCalendly, t }) {
  return (
    <article>
      <header id="overview" className="scroll-mt-40 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">
          <LocaleLink to="/case-studies" className={focus}>{t.caseStudiesFooter}</LocaleLink>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-white/80">{content.lead}</p>
      </header>

      <PageNav sections={sectionsFor(t)} label={t.onThisPage} />

      <section id="architecture" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">{t.architecture}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/80">{content.architectureIntro}</p>
        <div className="mt-6">
          <ReplicationPairDiagram {...content.diagram} />
        </div>
        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          {content.blocks.map((block) => (
            <div key={block.title} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
              <dt className="font-semibold text-yellow-300">{block.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/80">{block.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="delivery" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">{content.didHeading}</h2>
        <Bullets items={content.did} />
      </section>

      <section id="stack" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">{t.techStack}</h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.technologies}>
          {study.stack.map((item) => (
            <li key={item} className="rounded-full bg-neutral-900 px-3 py-1.5 text-sm text-white ring-1 ring-yellow-400/70">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="delivers" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">{t.deliversHeading}</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">{t.deliversIntro}</p>
        <Bullets items={content.delivers} />
      </section>

      <section id="book" className="scroll-mt-40 mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
        <h2 className="text-2xl font-bold text-yellow-400">{content.bookHeading}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/80">{content.bookText}</p>
        <button
          type="button"
          onClick={openCalendly}
          className="mt-6 rounded-xl bg-yellow-500/20 px-6 py-3 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
        >
          {t.bookCallTitle}
        </button>
      </section>
    </article>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const { lang } = useI18n();
  const t = ui[lang];
  const study = getCaseStudies(lang).find((item) => item.slug === slug);
  const content = getCaseStudyContent(slug, lang);
  const known = Boolean(study && caseStudyMetas[slug] && (slug === SHIPPING_SLUG || content));
  usePageMeta(known ? getCaseStudyMeta(slug, lang) : getNotFoundMeta(lang));

  if (!known) return <NotFound />;

  return (
    <CaseStudyChrome>
      {(openCalendly) =>
        slug === SHIPPING_SLUG ? (
          <ShippingAgencyCaseStudy
            openCalendly={openCalendly}
            study={study}
            copy={shippingCaseStudy[lang]}
            t={t}
          />
        ) : (
          <SharedLayoutCaseStudy study={study} content={content} openCalendly={openCalendly} t={t} />
        )
      }
    </CaseStudyChrome>
  );
}
