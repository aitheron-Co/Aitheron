// src/App.jsx
import CookieBanner from "./components/CookieBanner.jsx";
import { useEffect, useState } from "react";
import { hasAnalyticsConsent } from "./utils/consent";
import PartnershipsSection from "./components/PartnershipsSection.jsx";
import useClarityPageView from "./hooks/useClarityPageView";
import { loadClarityOnce } from "./utils/loadClarity";
import { Link } from "react-router-dom";
import { homeMeta } from "./seo.js";
import { usePageMeta } from "./hooks/usePageMeta.js";
import { CASE_STUDIES_PATH, caseStudies, caseStudyPath } from "./data/caseStudies.js";

export default function AitheronSite() {
  usePageMeta(homeMeta);
  // Track SPA page views in Clarity
  useClarityPageView();

  // Load Clarity after consent
  useEffect(() => {
    if (hasAnalyticsConsent()) loadClarityOnce("u3znow4ygn");
  }, []);

  // Logo (placed in /public/logo.png)
  const logoSrc = "/logo.png";

  // ===== Calendly =====
  const CALENDLY_URL =
    "https://calendly.com/aitheron/new-meeting?background_color=000000&text_color=ffffff&primary_color=d4a017";
  const openCalendly = (e) => {
    e?.preventDefault?.();

    // If widget is ready, open popup
    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      return;
    }

    // Otherwise, try again shortly once the widget script loads
    const tryLater = setInterval(() => {
      if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
        clearInterval(tryLater);
        window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      }
    }, 200);

    // Hard fallback after ~1.5s: just navigate to your Calendly page
    setTimeout(() => {
      try {
        clearInterval(tryLater);
      } catch {
        // The interval may already have been cleared.
      }
      if (!(window.Calendly && typeof window.Calendly.initPopupWidget === "function")) {
        window.location.href = CALENDLY_URL;
      }
    }, 1500);
  };

  // ===== Formspree =====
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrbywnyj";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (res.ok) {
        setSuccess(true);
        form.reset();
      } else {
        const j = await res.json().catch(() => ({}));
        setError(j?.errors?.[0]?.message || "Submission failed. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Close modal on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setShowForm(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Load Calendly widget script once (kept here as a safety net even though main.jsx injects globally)
  useEffect(() => {
    if (!document.querySelector("#calendly-widget-js")) {
      const s = document.createElement("script");
      s.id = "calendly-widget-js";
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen w-full text-white bg-black selection:bg-yellow-500/30 selection:text-yellow-200">
      {/* =================== HEADER (Responsive) =================== */}
      <header className={`sticky top-0 relative ${mobileOpen ? "z-[80]" : "z-50"}`}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,160,23,0.25),rgba(0,0,0,0.1)_40%,rgba(0,0,0,1))]" />
        <div className="relative mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Brand */}
          <div className="flex shrink-0 items-center gap-3">
            <img src="/logo.png" alt="Aitheron Logo" className="h-10 w-10 object-contain rounded-full" />
            <span className="text-lg md:text-xl font-semibold tracking-widest text-yellow-400">AITHERON</span>
          </div>

          {/* Desktop nav. It only fits on one line from 1280px; narrower
              widths use the menu button so the links do not cover the logo. */}
          <nav className="hidden xl:flex flex-1 min-w-0 flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm">
            <a href="#services" className="shrink-0 whitespace-nowrap hover:text-yellow-400">Services</a>
            <span className="inline-flex shrink-0 flex-col items-start gap-0.5 leading-tight">
              <Link to={CASE_STUDIES_PATH} className="whitespace-nowrap hover:text-yellow-400">Case Studies</Link>
              {caseStudies.map((study) => (
                <Link key={study.slug} to={caseStudyPath(study.slug)} className="whitespace-nowrap text-xs text-yellow-200 hover:text-yellow-400">
                  {study.navLabel}
                </Link>
              ))}
            </span>
            <a href="#industries" className="shrink-0 whitespace-nowrap hover:text-yellow-400">Industries</a>
            <a href="#why" className="shrink-0 whitespace-nowrap hover:text-yellow-400">Why Us</a>
            <a href="#partnerships" className="shrink-0 whitespace-nowrap hover:text-yellow-400">Partnerships</a>
            <a href="#contact" className="shrink-0 whitespace-nowrap hover:text-yellow-400">Contact</a>

<a
  href="tel:+302100140327"
  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
  aria-label="Call Aitheron for business inquiries"
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
  </svg>
  <span className="whitespace-nowrap text-white/70">Business inquiries:</span>
  <span className="whitespace-nowrap">+30 210 0140327</span>
</a>
            
            {/* CTA group */}
            <div className="flex shrink-0 items-center gap-3">
              <a
                href="https://www.linkedin.com/company/aitheron"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Aitheron on LinkedIn"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M19 0H5A5 5 0 0 0 0 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM7.5 20H5V9h2.5v11Zm-1.3-12.6A1.45 1.45 0 1 1 7.65 6a1.45 1.45 0 0 1-1.45 1.4ZM20 20h-2.5v-5.6c0-1.46-.52-2.45-1.82-2.45-1 0-1.6.68-1.86 1.33-.1.24-.12.58-.12.92V20H11.2s.03-9.5 0-10.5H13.7v1.49c.33-.5 1.16-1.22 2.7-1.22 1.97 0 3.6 1.29 3.6 4.07V20Z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="https://calendly.com/aitheron/new-meeting"
                onClick={openCalendly}
                className="whitespace-nowrap rounded-full bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400"
              >
                Book a call
              </a>
            </div>
          </nav>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="xl:hidden inline-flex items-center justify-center rounded-lg p-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen ? "true" : "false"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h16v2H4z" />
            </svg>
          </button>
        </div>

{/* Floating mobile call button */}
<a
  href="tel:+302100140327"
  className="fixed bottom-4 right-4 z-[70] md:hidden inline-flex items-center gap-2 rounded-full bg-yellow-500/90 px-4 py-3 text-black font-semibold shadow-lg hover:bg-yellow-400 transition"
  aria-label="Call Aitheron"
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
  </svg>
  <span>Call us</span>
</a>
        
        {/* Mobile dropdown (overlay) */}
        {mobileOpen && (
          <div
            className="xl:hidden fixed inset-x-0 bottom-0 top-[72px] z-[80] overflow-y-auto bg-black"
            role="dialog"
            aria-modal="true"
          >
            <div className="mx-auto max-w-7xl px-6 py-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg p-2 text-white/70 hover:text-white"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3z" />
                  </svg>
                </button>
              </div>

              <nav className="grid gap-2 text-base">
                <a href="#services" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Services</a>
                <Link to={CASE_STUDIES_PATH} className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Case Studies</Link>
                {caseStudies.map((study) => (
                  <Link key={study.slug} to={caseStudyPath(study.slug)} className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>
                    {study.navLabel}
                  </Link>
                ))}
                <a href="#industries" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Industries</a>
                <a href="#why" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Why Us</a>
                <a href="#partnerships" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Partnerships</a>
                <a href="#contact" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>Contact</a>

<a
  href="tel:+302100140327"
  className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
  onClick={() => setMobileOpen(false)}
>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
  </svg>
  <span>Business inquiries: +30 210 0140327</span>
</a>
                
                <div className="mt-2 grid gap-2">
                  <a
                    href="https://www.linkedin.com/company/aitheron"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
                    onClick={() => setMobileOpen(false)}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M19 0H5A5 5 0 0 0 0 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM7.5 20H5V9h2.5v11Zm-1.3-12.6A1.45 1.45 0 1 1 7.65 6a1.45 1.45 0 0 1-1.45 1.4ZM20 20h-2.5v-5.6c0-1.46-.52-2.45-1.82-2.45-1 0-1.6.68-1.86 1.33-.1.24-.12.58-.12.92V20H11.2s.03-9.5 0-10.5H13.7v1.49c.33-.5 1.16-1.22 2.7-1.22 1.97 0 3.6 1.29 3.6 4.07V20Z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href="https://calendly.com/aitheron/new-meeting"
                    onClick={(e) => { setMobileOpen(false); openCalendly(e); }}
                    className="rounded-xl bg-yellow-500 px-3 py-3 text-center font-semibold text-black hover:bg-yellow-400"
                  >
                    Book a free 30-minute call
                  </a>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>
      {/* ================= END HEADER (Responsive) ================= */}

      {/* Hero */}
      <section id="hero" className="relative scroll-mt-24 overflow-hidden">
        <div className="absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Oracle and SQL Server <span className="text-yellow-400">DBA for maritime and shipping</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-white/80">
              AITHERON O.E. is Alexander Christodoulou’s Oracle and SQL Server consultancy for maritime and shipping companies. The work is administration, APEX, ORDS and Forms modernisation, Data Guard and high availability, and cloud database migration.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3" id="cta">
              <a
                href="https://calendly.com/aitheron/new-meeting"
                onClick={openCalendly}
                className="rounded-xl bg-yellow-500 px-5 py-3 text-base font-semibold text-black hover:bg-yellow-400"
              >
                Book a free 30-minute call
              </a>
              <a href="#services" className="rounded-xl bg-white/5 px-5 py-3 ring-1 ring-white/10 hover:bg-white/10">
                Explore Services
              </a>
              <button
                onClick={() => { setShowForm(true); setSuccess(false); setError(""); }}
                className="rounded-xl px-5 py-3 text-white/80 ring-1 ring-white/10 hover:bg-white/10"
              >
                Get a Proposal
              </button>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-2">
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" /> Oracle and SQL Server</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" /> Cloud database migration</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" /> Monthly health checks</li>
              <li className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" /> Managed remote DBA</li>
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-black overflow-hidden ring-1 ring-yellow-500/30 p-2 grid place-items-center">
              <img src={logoSrc} alt="Aitheron Logo" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24 border-t border-white/10 bg-neutral-950/40">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">Services</h2>
          <p className="mt-3 max-w-3xl text-white/80">
            Oracle and SQL Server administration for production systems, cloud database migration, and ongoing remote support.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <Card title="Oracle Database" points={[
              "Administration, performance, backup, and recovery",
              "APEX, ORDS, and Forms modernisation",
              "Data Guard and high availability",
            ]} />
            <Card title="SQL Server" points={[
              "Administration, performance, and maintenance",
              "Backup, recovery, and high availability",
              "SQL Server migrations, including to a cloud database service",
            ]} />
            <Card title="Cloud database migration" points={[
              "Oracle and SQL Server moves onto cloud database services",
              "Azure SQL, Amazon RDS, and Oracle Cloud, chosen for the workload",
              "Cutover planning and the handover after the move",
            ]} />
            <Card title="Monthly database health checks" points={[
              "A scheduled look at backups, space, performance, and jobs",
              "Written findings and a short list of recommended work",
              "A standing monthly check, or a single review",
            ]} />
            <Card title="Managed DBA" points={[
              "Ongoing remote DBA support for Oracle and SQL Server",
              "Day-to-day administration, changes, and incident help",
              "Limited to the systems and hours agreed in advance",
            ]} />
          </div>

          <div className="mt-10 text-sm text-white/60">
            <p className="uppercase tracking-widest text-white/40">Platforms</p>
            <p>Oracle Database, APEX, ORDS, Forms, and Data Guard • SQL Server • Cloud databases on Azure, AWS, and Oracle Cloud</p>
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section id="case-studies" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">Case Studies</h2>
              <p className="mt-3 text-white/80">
                An Oracle platform AITHERON designed and installed for a shipping agency group.
              </p>
            </div>
            <Link to={CASE_STUDIES_PATH} className="text-yellow-400 hover:text-yellow-300">
              All case studies
            </Link>
          </div>
          <div className="mt-8 grid gap-6">
            {caseStudies.map((study) => (
              <Link
                key={study.slug}
                to={caseStudyPath(study.slug)}
                className="block rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 hover:ring-yellow-500/40"
              >
                <p className="text-xs uppercase tracking-widest text-yellow-300">Oracle</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{study.title}</h3>
                <p className="mt-3 max-w-3xl text-sm text-white/80">{study.summary}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-yellow-400">Read the case study</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <PartnershipsSection />

      {/* Industries */}
      <section id="industries" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">Industries We Serve</h2>
          <p className="mt-3 max-w-3xl text-white/80">
            Maritime and shipping IT is the focus. The same database work applies in the other industries listed here.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-white/80">
            {[
              "Maritime / Shipping",
              "Financial Services",
              "Healthcare & Life Sciences",
              "Retail & E-commerce",
              "Manufacturing & Supply Chain",
              "Telecom & Media",
              "Public Sector (Greece & Cyprus)",
            ].map((it) => (
              <li
                key={it}
                className={
                  it === "Maritime / Shipping"
                    ? "rounded-2xl bg-yellow-600/10 p-4 ring-1 ring-yellow-500/40 font-medium text-white"
                    : "rounded-2xl bg-white/5 p-4 ring-1 ring-white/10"
                }
              >
                {it}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why Us */}
      <section id="why" className="scroll-mt-24 border-t border-white/10 bg-neutral-950/30">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">Why AITHERON?</h2>
            <ul className="mt-6 space-y-3 text-white/80">
              <li>Oracle and SQL Server administration, including databases that already run in the cloud.</li>
              <li>Monthly health checks and managed DBA support, as well as one-off project work.</li>
              <li>Based in Piraeus, with maritime and shipping systems as the focus.</li>
              <li>Remote work with companies in Greece and abroad.</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-yellow-600/10 p-6 ring-1 ring-yellow-500/30">
            <h3 className="text-lg font-semibold text-yellow-300">Ways to engage</h3>
            <ol className="mt-3 list-decimal pl-5 text-white/80 space-y-1">
              <li>Monthly database health check</li>
              <li>Managed DBA — ongoing remote support</li>
              <li>A defined project, such as a migration, Data Guard, or an APEX, ORDS, or Forms change</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">Talk through a database question</h2>
          <p className="mt-3 text-white/80">
            AITHERON O.E. is based in Piraeus and works remotely with maritime and shipping companies.
          </p>
          <div className="mt-8">
            <a
              href="https://calendly.com/aitheron/new-meeting"
              onClick={openCalendly}
              className="inline-flex rounded-xl bg-yellow-500 px-8 py-4 text-lg font-semibold text-black hover:bg-yellow-400"
            >
              Book a free 30-minute call
            </a>
            <p className="mt-3 text-sm text-white/60">
              <a href="https://calendly.com/aitheron/new-meeting" onClick={openCalendly} className="text-yellow-400 hover:underline">
                calendly.com/aitheron/new-meeting
              </a>
              <span> · 30 minutes · no charge</span>
            </p>
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-3">
          <ContactCard label="Email" value="contact@aitheron.gr" />
          <ContactCard label="Business inquiries" value="+30 210 0140327" />
          <ContactCard label="Web" value="www.aitheron.gr" />
          </div>
          <div className="mt-6">
            <button
              onClick={() => { setShowForm(true); setSuccess(false); setError(""); }}
              className="rounded-xl bg-white/5 px-6 py-3 ring-1 ring-white/10 text-white/80 hover:bg-white/10"
            >
              Request a proposal instead
            </button>
          </div>
          <a
            href="#hero"
            className="mt-8 inline-block rounded-xl bg-yellow-500/20 px-6 py-3 ring-1 ring-yellow-500/40 text-yellow-200 hover:bg-yellow-500/30"
          >
            Back to top
          </a>
        </div>
      </section>

      {/* Modal: Proposal Form */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-2xl bg-neutral-900 p-6 ring-1 ring-yellow-500/40">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-yellow-300">Request a Proposal</h3>
              <button onClick={() => setShowForm(false)} aria-label="Close" className="text-white/60 hover:text-white">✕</button>
            </div>

            {success ? (
              <div className="mt-6 rounded-xl bg-green-600/15 p-4 ring-1 ring-green-600/30 text-green-200">
                Thank you! Your request has been sent. We'll get back to you within one business day.
                <div className="mt-4 flex justify-end">
                  <button onClick={() => setShowForm(false)} className="rounded bg-white/10 px-4 py-2 text-white hover:bg-white/15">Close</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                {/* Honeypot anti-spam */}
                <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <input required name="name" placeholder="Your name" className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                  <input required type="email" name="email" placeholder="Email" className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                </div>
                <input name="company" placeholder="Company" className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                <textarea required name="message" rows={5} placeholder="Project details, timelines, budgets..." className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />

                {/* Subject for emails you receive */}
                <input type="hidden" name="_subject" value="AITHERON: Proposal Request" />

                {error && <p className="text-red-300 text-sm">{error}</p>}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="text-white/60 hover:text-white">Cancel</button>
                  <a href="https://calendly.com/aitheron/new-meeting" onClick={openCalendly} className="rounded bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400">Book a free 30-minute call</a>
                  <button
                    disabled={submitting}
                    type="submit"
                    className="rounded bg-yellow-500/20 px-4 py-2 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending…" : "Send"}
                  </button>
                </div>
                <p className="text-xs text-white/50">We respect your privacy. Your details are used only to contact you about this request.</p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Legal */}
      <section id="legal" className="border-t border-white/10 bg-neutral-950/30">
        <div className="mx-auto max-w-5xl px-6 py-12 text-left text-white/70 space-y-4">
          <h2 className="text-xl font-semibold text-yellow-400">Privacy Policy & Legal Notice</h2>

          <p>
            AITHERON respects your privacy and complies with the EU General Data Protection Regulation (GDPR).
            We only collect the personal information that you voluntarily provide through our contact forms or business communications.
            This information is used exclusively for responding to your inquiries, preparing proposals, or maintaining a business relationship.
          </p>

          <p>
            We do not share, sell, or rent your data to any third parties.
            All submitted information is stored securely and only for as long as necessary for the purposes outlined above.
          </p>

          <p>
            If you wish to request access to, correction, or deletion of your personal data, you may contact us at
            <a href="mailto:contact@aitheron.gr" className="text-yellow-400 hover:underline ml-1">contact@aitheron.gr</a>.
          </p>

          <strong>Company:</strong> AITHERON O.E. • Πλ. Ιπποδαμείας 8, Πειραιάς, Αττική, 18531, Greece • VAT: EL803032552  
<br />
<strong>Phone:</strong> +30 210 0140327
<br />
<strong>Website:</strong> www.aitheron.gr

          <p className="text-sm text-white/50">
            By using this website, you agree to our Privacy Policy.
            This site may use cookies or analytics tools solely to understand aggregated traffic and improve user experience.
          </p>
        </div>
      </section>

      {/* Footer */}
     
      <footer className="border-t border-white/10 text-center text-xs text-white/60 py-8 space-y-4">
        <nav aria-label="Case studies" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          <Link to={CASE_STUDIES_PATH} className="text-yellow-400 hover:text-yellow-300">Case Studies</Link>
        </nav>
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> <span className="font-semibold text-white">AITHERON</span>. All rights reserved.</p>

        <div className="flex justify-center gap-6 text-yellow-400">
          <a
            href="https://www.linkedin.com/company/aitheron"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-yellow-300 transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.762 2.239 5 5 5h14c2.762 0 5-2.238 5-5v-14c0-2.761-2.238-5-5-5zm-11.75 20h-2.5v-10h2.5v10zm-1.25-11.5c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm13 11.5h-2.5v-5.604c0-1.337-.025-3.061-1.865-3.061-1.867 0-2.155 1.458-2.155 2.964v5.701h-2.5v-10h2.4v1.367h.034c.334-.632 1.155-1.299 2.377-1.299 2.541 0 3.009 1.673 3.009 3.848v6.084z" />
            </svg>
            <span>Follow us on LinkedIn</span>
          </a>
        </div>

        <p className="text-white/40 text-[10px]">
          AITHERON O.E. is a Greece-based Oracle and SQL Server DBA consultancy for maritime and shipping IT.
        </p>

        <p>
  <span className="font-semibold text-yellow-400">Business inquiries:</span>
  <a href="tel:+302100140327" className="text-yellow-400 hover:underline ml-1">
    +30 210 0140327
  </a>
</p>
      </footer>

      {/* Cookie banner (consent) */}
      <CookieBanner />
    </div>
  );
}

function Card({ title, points }) {
  return (
    <div className="h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
      <h3 className="text-lg font-semibold text-yellow-300">{title}</h3>
      <ul className="mt-3 space-y-2 text-white/80 text-sm">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-yellow-400" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactCard({ label, value }) {
  const isEmail = label.toLowerCase() === "email";
  const isPhone =
  label.toLowerCase() === "phone" ||
  label.toLowerCase() === "business inquiries";
  const isWeb = label.toLowerCase() === "web";

  let content = value;

  if (isEmail) {
    content = (
      <a href={`mailto:${value}`} className="text-white/90 hover:text-yellow-300 transition">
        {value}
      </a>
    );
  } else if (isPhone) {
    const telValue = value.replace(/\s+/g, "");
    content = (
      <a href={`tel:${telValue}`} className="text-white/90 hover:text-yellow-300 transition">
        {value}
      </a>
    );
  } else if (isWeb) {
    content = (
      <a
        href={`https://${value.replace(/^https?:\/\//, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/90 hover:text-yellow-300 transition"
      >
        {value}
      </a>
    );
  }

  return (
    <div className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
      <p className="text-white/60 text-xs uppercase tracking-widest">{label}</p>
      <p className="mt-1">{content}</p>
    </div>
  );
}
