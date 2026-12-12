import { Link, useParams } from "react-router-dom";
import CaseStudyChrome from "../components/CaseStudyChrome.jsx";
import ReplicationPairDiagram from "../components/ReplicationPairDiagram.jsx";
import ShippingPlatformDiagram from "../components/ShippingPlatformDiagram.jsx";
import { caseStudies } from "../data/caseStudies.js";
import { caseStudyContent } from "../data/caseStudyContent.js";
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
  { href: "#delivers", label: "What it delivers" },
  { href: "#book", label: "Book a call" },
];

function ShippingAgencyCaseStudy({ openCalendly }) {
  const study = caseStudies.find((item) => item.slug === SHIPPING_SLUG);

  return (
    <article>
      <header id="overview" className="scroll-mt-40 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">
          <Link to="/case-studies" className="rounded hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300">
            Case Studies
          </Link>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-white/80">
          AITHERON designed the architecture and did the installation and configuration of an Oracle application platform for a shipping agency group.
          The browser reaches ORDS and Jasper on an application server, and Oracle Forms on its own server.
          Both servers connect to the database server, where Oracle Database 26ai and Oracle APEX run.
          APEX talks to the database directly.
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

      <section id="challenge" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">The challenge</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          The architecture was outdated. That was first a licensing and security problem.
          Second, every component was installed together on a single server: Oracle APEX, Oracle Forms, Oracle Database, Jasper, and ORDS.
        </p>
      </section>

      <section id="architecture" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">Architecture</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/80">
          The installation is four tiers: the browser, an application server for ORDS and Jasper, an Oracle Forms server, and a database server for Oracle Database 26ai with APEX.
        </p>
        <div className="mt-6">
          <ShippingPlatformDiagram />
        </div>

        <dl className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Users / browser</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              People use a web browser. From there they reach ORDS on the application server and Oracle Forms on its own server.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Application server: ORDS and Jasper</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              ORDS and Jasper reports are installed on a separate application server. ORDS is the path from the browser to the database server. Jasper prints documents from this same server and reads report data from the database.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Database server: Oracle Database 26ai and APEX</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Oracle Database 26ai and Oracle APEX run on the database server. APEX runs inside the database and talks to the database directly.
            </dd>
          </div>
          <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
            <dt className="font-semibold text-yellow-300">Oracle Forms server</dt>
            <dd className="mt-2 text-sm leading-relaxed text-white/80">
              Oracle Forms runs on its own server. Users reach it from the browser, and the Forms server connects to Oracle Database 26ai.
            </dd>
          </div>
        </dl>
      </section>

      <section id="delivery" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">What AITHERON did</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          AITHERON designed the architecture and did the installation and configuration for a shipping agency group.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/80">
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Designed four tiers: the browser, an application server, an Oracle Forms server, and a database server.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Installed and configured Oracle Database 26ai and Oracle APEX on the database server.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Installed and configured ORDS and Jasper reports on the application server.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Installed and configured Oracle Forms on its own server.
          </li>
        </ul>
      </section>

      <section id="stack" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">Tech stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {study.stack.map((item) => (
            <li
              key={item}
              className="rounded-full bg-neutral-900 px-3 py-1.5 text-sm text-white ring-1 ring-yellow-400/70"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="delivers" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">What the architecture delivers</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">
          By design, the new architecture delivers the following.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-white/80">
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Components are separated into tiers: ORDS and Jasper on an application server, Oracle Forms on its own server, and Oracle Database 26ai with APEX on a database server.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            The database tier is a supported, current stack on Oracle Database 26ai, with APEX running in that database.
          </li>
          <li className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" aria-hidden="true" />
            Separating the old single-server installation reduces the licensing and security exposure of that setup.
          </li>
        </ul>
      </section>

      <section id="book" className="scroll-mt-40 mt-12 rounded-3xl bg-yellow-600/10 p-6 text-center ring-1 ring-yellow-500/30 sm:p-8">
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

const genericSections = [
  { href: "#overview", label: "Overview" },
  { href: "#architecture", label: "Architecture" },
  { href: "#delivery", label: "What AITHERON did" },
  { href: "#stack", label: "Tech stack" },
  { href: "#delivers", label: "What it delivers" },
  { href: "#book", label: "Book a call" },
];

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

function SharedLayoutCaseStudy({ study, content, openCalendly }) {
  return (
    <article>
      <header id="overview" className="scroll-mt-40 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-yellow-300">
          <Link to="/case-studies" className="rounded hover:text-yellow-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300">
            Case Studies
          </Link>
        </p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-white/80">{content.lead}</p>
      </header>

      <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
        {genericSections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-white ring-1 ring-white/15 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
          >
            {section.label}
          </a>
        ))}
      </nav>

      <section id="architecture" className="scroll-mt-40 mt-12">
        <h2 className="text-2xl font-bold text-yellow-400">Architecture</h2>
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
        <h2 className="text-2xl font-bold text-yellow-400">Tech stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {study.stack.map((item) => (
            <li
              key={item}
              className="rounded-full bg-neutral-900 px-3 py-1.5 text-sm text-white ring-1 ring-yellow-400/70"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="delivers" className="scroll-mt-40 mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold text-yellow-400">What the architecture delivers</h2>
        <p className="mt-3 text-base leading-relaxed text-white/80">By design, the architecture delivers the following.</p>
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
          Book a Call
        </button>
      </section>
    </article>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies.find((item) => item.slug === slug);
  const content = caseStudyContent[slug];
  const known = Boolean(study && caseStudyMetas[slug] && (slug === SHIPPING_SLUG || content));
  usePageMeta(known ? caseStudyMetas[slug] : notFoundMeta);

  if (!known) return <NotFound />;

  return (
    <CaseStudyChrome>
      {(openCalendly) =>
        slug === SHIPPING_SLUG ? (
          <ShippingAgencyCaseStudy openCalendly={openCalendly} />
        ) : (
          <SharedLayoutCaseStudy study={study} content={content} openCalendly={openCalendly} />
        )
      }
    </CaseStudyChrome>
  );
}
