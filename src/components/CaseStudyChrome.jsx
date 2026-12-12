import { Link } from "react-router-dom";
import { CASE_STUDIES_PATH } from "../data/caseStudies.js";
import { CaseStudiesDropdown } from "./CaseStudiesMenu.jsx";
import { ServicesDropdown } from "./ServicesMenu.jsx";
import { useCalendly } from "../hooks/useCalendly.js";

const bookClass =
  "rounded-full bg-yellow-500/20 px-4 py-2 text-sm text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

const linkClass =
  "rounded text-sm text-white/90 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300";

export default function CaseStudyChrome({ children }) {
  const openCalendly = useCalendly();

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-500/30 selection:text-yellow-200">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black shadow-[0_1px_0_rgba(255,255,255,0.06),0_10px_24px_-16px_rgba(0,0,0,0.9)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-3 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300">
            <img src="/logo.png" alt="Aitheron Logo" className="h-10 w-10 rounded-full object-contain" />
            <span className="text-lg font-semibold tracking-widest text-yellow-400">AITHERON</span>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/" className={linkClass}>Home</Link>
            <ServicesDropdown buttonClassName="text-sm text-white/90" align="right" />
            <CaseStudiesDropdown buttonClassName="text-sm text-white/90" align="right" />
            <button type="button" onClick={openCalendly} className={bookClass}>
              Book a Call
            </button>
          </nav>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        {typeof children === "function" ? children(openCalendly) : children}
      </main>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/70">
        <nav aria-label="Case studies" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link to={CASE_STUDIES_PATH} className="text-yellow-300 hover:text-yellow-200">
            Case Studies
          </Link>
          <Link to="/#contact" className="text-yellow-300 hover:text-yellow-200">
            Contact
          </Link>
        </nav>
        <p className="mt-4">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          <span className="font-semibold text-white">AITHERON</span>. All rights reserved.
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs text-white/50">
          AITHERON O.E. is a Greece-based Oracle, SQL Server and DB2 DBA consultancy for maritime and shipping IT.
        </p>
        <p className="mt-2 text-xs text-white/60">
          <a href="mailto:contact@aitheron.gr" className="text-yellow-300 hover:underline">contact@aitheron.gr</a>
          <span aria-hidden="true"> · </span>
          <a href="tel:+302100140327" className="text-yellow-300 hover:underline">+30 210 0140327</a>
        </p>
      </footer>
    </div>
  );
}
