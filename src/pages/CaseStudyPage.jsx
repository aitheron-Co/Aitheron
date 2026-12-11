import { Link, useParams } from "react-router-dom";
import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import ShippingPlatformDiagram from "../components/ShippingPlatformDiagram.jsx";
import { caseStudies } from "../data/caseStudies.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { caseStudyMetas, notFoundMeta } from "../seo.js";
import NotFound from "./NotFound.jsx";

const SHIPPING_SLUG = "shipping-agency-oracle-platform";

const sections = [
  { href: "#overview", label: "Overview" },
  { href: "#challenge", label: "The challenge" },
  { href: "#architecture", label: "Architecture" },
  { href: "#delivery", label: "What AITHERON did" },
  { href: "#stack", label: "Tech stack" },
  { href: "#results", label: "Results" },
  { href: "#quote", label: "Client quote" },
  { href: "#book", label: "Book a call" },
];

function ConfirmNote({ children }) {
  return (
    <div className="mt-4 rounded-2xl bg-yellow-400 p-4 text-black ring-2 ring-yellow-200">
      <p className="text-xs font-bold uppercase tracking-widest">Placeholder — replace before publish</p>
      <p className="mt-2 text-base font-semibold leading-relaxed">{children}</p>
    </div>
  );
}

function ShippingAgencyCaseStudy({ openCalendly }) {
  const study = caseStudies.find((item) => item.slug === SHIPPING_SLUG);

  return (
    <article>
      <header id="overview" className="scroll-mt-24 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">
          <Link to="/case-studies" className="rounded hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300">
            Case Studies
          </Link>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-white/80">
          AITHERON architected and built an Oracle application platform for a global shipping agency group.
          People use an Oracle APEX application in the browser. That application calls Oracle REST Data Services (ORDS) APIs, which use Oracle Database 26ai.
          Jasper reports produce the documents the platform prints. Integrating Oracle Forms is planned as the next phase and is not part of the platform as built.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          Passages marked [TO CONFIRM] are open items for the page owner. They are not claims about the engagement.
        </p>
      </header>

      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
        {sections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-white ring-1 ring-white/15 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <section id="challenge" className="scroll-mt-24 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">The challenge</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          Shipping agency work depends on a shared application for day-to-day operations and on documents that can be printed and handed on.
          That is the shape of problem this kind of Oracle platform is for. The challenge this group actually set — the constraints, the systems already in place, and what success meant — is not confirmed for this page.
        </p>
        <ConfirmNote>
          [TO CONFIRM: the operational challenge, constraints, and what success looked like for this shipping agency group.]
        </ConfirmNote>
      </section>

      <section id="architecture" className="scroll-mt-24 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">Architecture</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/80">
          The running platform is four layers in a line, plus a reporting service for printing. Oracle Forms is shown separately because it is planned, not delivered.
        </p>
        <div className="mt-6">
          <ShippingPlatformDiagram />
        </div>

        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Users / browser</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Agency staff use the application from a web browser. The current UI does not require a separate desktop client.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Oracle APEX</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Oracle APEX is the application UI. Screens run in the browser as part of the Oracle stack, rather than as a separate front-end codebase. That fits a shipping operation whose staff need the same application wherever they are, without installing a desktop client.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Oracle REST Data Services (ORDS)</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              ORDS is the REST layer. It publishes HTTP APIs in front of Oracle Database. In this platform those APIs sit between Oracle APEX and the database, so the UI calls REST services for data rather than each screen opening its own path to the database.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Oracle Database 26ai</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Oracle Database 26ai is the database. It holds the operational data the REST APIs read and write. It is the system of record for the application.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Jasper reports</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Jasper reports is the document-printing service. It fills a report template and renders a document for printing. Shipping work depends on formatted documents; keeping that layout in a reporting service leaves the APEX screens for interactive work.
            </dd>
          </div>
          <div className="rounded-2xl border-2 border-dashed border-yellow-300 p-5">
            <dt className="font-semibold text-yellow-300">Oracle Forms · next phase</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Oracle Forms is Oracle&apos;s long-standing technology for data-entry screens. Integration with this platform is the planned next phase. It is not part of the platform as built, which is why the diagram uses a dashed outline.
            </dd>
          </div>
        </dl>
      </section>

      <section id="delivery" className="scroll-mt-24 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">What AITHERON did</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          AITHERON architected and built this platform for a global shipping agency group. The build covers the pieces below. Anything outside that list is not stated here.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/80">
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Architected the Oracle application platform and built it on the stack in the diagram.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Application UI in Oracle APEX.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            REST layer with Oracle REST Data Services (ORDS).
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Database on Oracle Database 26ai.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Document printing with Jasper reports.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Oracle Forms integration is the planned next phase. It is not part of this build.
          </li>
        </ul>
      </section>

      <section id="stack" className="scroll-mt-24 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">Tech stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Confirmed technologies">
          {study.stack.map((item) => (
            <li
              key={item}
              className="rounded-full bg-neutral-900 px-3 py-1.5 text-sm text-white ring-1 ring-yellow-400/70"
            >
              {item}
            </li>
          ))}
          <li className="rounded-full border border-dashed border-yellow-300 px-3 py-1.5 text-sm text-yellow-100">
            {study.nextPhase} · next phase
          </li>
        </ul>
      </section>

      <section id="results" className="scroll-mt-24 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">Results</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          No performance figures, user counts, timelines, team size, or business results are confirmed for publication. None are shown.
        </p>
        <ConfirmNote>
          [TO CONFIRM: measurable results the client agrees to publish. No figures, timelines, user counts, team size, or business outcomes are confirmed, so none are shown.]
        </ConfirmNote>
      </section>

      <section id="quote" className="scroll-mt-24 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">Client quote</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          There is no approved quote yet. The note below is a placeholder, not a testimonial.
        </p>
        <ConfirmNote>
          [TO CONFIRM: a client quote, the speaker&apos;s role, and permission to publish it. Do not name the organisation.]
        </ConfirmNote>
      </section>

      <section id="book" className="scroll-mt-24 mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
        <h2 className="text-2xl font-bold text-yellow-400">Planning an Oracle application platform?</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/80">
          Book a call with AITHERON to talk through Oracle APEX, ORDS, and Oracle Database work.
        </p>
        <button
          type="button"
          onClick={openCalendly}
          className="mt-6 rounded-xl bg-yellow-500/20 px-6 py-3 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
        >
          Book a Call
        </button>
      </section>
    </article>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);
  const known = study && slug === SHIPPING_SLUG;
  usePageMeta(known ? caseStudyMetas[slug] : notFoundMeta);

  if (!known) return <NotFound />;

  return (
    <CaseStudyChrome>
      {(openCalendly) => <ShippingAgencyCaseStudy openCalendly={openCalendly} />}
    </CaseStudyChrome>
  );
}
