// src/App.jsx
import CookieBanner from "./components/CookieBanner.jsx";
import { useEffect, useState } from "react";
import { hasAnalyticsConsent } from "./utils/consent";
import PartnershipsSection from "./components/PartnershipsSection.jsx";
import useClarityPageView from "./hooks/useClarityPageView";
import { loadClarityOnce } from "./utils/loadClarity";
import { getHomeMeta } from "./seo.js";
import { usePageMeta } from "./hooks/usePageMeta.js";
import { CASE_STUDIES_PATH, caseStudyPath, getCaseStudies } from "./data/caseStudies.js";
import { servicePageLinks } from "./data/serviceNav.js";
import { CaseStudiesDropdown, CaseStudiesMobileList } from "./components/CaseStudiesMenu.jsx";
import { ServicesDropdown, ServicesMobileList } from "./components/ServicesMenu.jsx";
import HealthCheckFaq from "./components/HealthCheckFaq.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { LocaleLink } from "./i18n/I18nProvider.jsx";
import { useI18n } from "./i18n/context.js";
import { homeCopy } from "./i18n/homeCopy.js";
import { ui } from "./i18n/ui.js";

export default function AitheronSite() {
  const { lang } = useI18n();
  const copy = homeCopy[lang];
  const t = ui[lang];
  const studies = getCaseStudies(lang);
  usePageMeta(getHomeMeta(lang));
  useClarityPageView();

  useEffect(() => {
    if (hasAnalyticsConsent()) loadClarityOnce("u3znow4ygn");
  }, []);

  const logoSrc = "/logo.png";

  const CALENDLY_URL =
    "https://calendly.com/aitheron/new-meeting?background_color=000000&text_color=ffffff&primary_color=d4a017";
  const openCalendly = (e) => {
    e?.preventDefault?.();

    if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      return;
    }

    const tryLater = setInterval(() => {
      if (window.Calendly && typeof window.Calendly.initPopupWidget === "function") {
        clearInterval(tryLater);
        window.Calendly.initPopupWidget({ url: CALENDLY_URL });
      }
    }, 200);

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
        setError(j?.errors?.[0]?.message || copy.form.submitFailed);
      }
    } catch {
      setError(copy.form.networkError);
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setShowForm(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!document.querySelector("#calendly-widget-js")) {
      const s = document.createElement("script");
      s.id = "calendly-widget-js";
      s.src = "https://assets.calendly.com/assets/external/widget.js";
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);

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
      <header className={`sticky top-0 relative border-b border-white/10 bg-black shadow-[0_1px_0_rgba(255,255,255,0.06),0_10px_24px_-16px_rgba(0,0,0,0.9)] ${mobileOpen ? "z-[80]" : "z-50"}`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,160,23,0.25),rgba(0,0,0,0.1)_40%,rgba(0,0,0,1))]" />
        <div className="relative mx-auto max-w-7xl px-4 py-4 flex items-center justify-between xl:px-5">
          <div className="flex shrink-0 items-center gap-3">
            <img src="/logo.png" alt={t.logoAlt} className="h-10 w-10 object-contain rounded-full" />
            <span className="text-lg md:text-xl font-semibold tracking-widest text-yellow-400">AITHERON</span>
          </div>

          {/* Desktop nav stays on one line from 1280px. Spacing is tighter there
              so the language switcher and the longer Greek labels still fit. */}
          <nav className={`hidden xl:flex flex-1 min-w-0 flex-nowrap items-center justify-end ${lang === "el" ? "gap-x-1 text-xs" : "gap-x-1.5 text-[13px]"}`}>
            <ServicesDropdown />
            <CaseStudiesDropdown />
            <a href="#industries" className="shrink-0 whitespace-nowrap hover:text-yellow-400">{t.industries}</a>
            <a href="#why" className="shrink-0 whitespace-nowrap hover:text-yellow-400">{t.whyUs}</a>
            <a href="#partnerships" className="shrink-0 whitespace-nowrap hover:text-yellow-400">{t.partnerships}</a>
            <a href="#contact" className="shrink-0 whitespace-nowrap hover:text-yellow-400">{t.contact}</a>

            <a
              href="tel:+302100140327"
              className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20 ${lang === "el" ? "gap-1 px-1.5 py-1" : "gap-1.5 px-2 py-1.5"}`}
              aria-label={t.callAria}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
              </svg>
              <span className="whitespace-nowrap text-white/70">{t.businessInquiries}</span>
              <span className="whitespace-nowrap">+30 210 0140327</span>
            </a>

            <div className={`flex shrink-0 items-center ${lang === "el" ? "gap-1.5" : "gap-2"}`}>
              <a
                href="https://www.linkedin.com/company/aitheron"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.followLinkedIn}
                className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-full text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20 ${lang === "el" ? "gap-1 px-1.5 py-1" : "gap-1.5 px-2 py-1.5"}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M19 0H5A5 5 0 0 0 0 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5ZM7.5 20H5V9h2.5v11Zm-1.3-12.6A1.45 1.45 0 1 1 7.65 6a1.45 1.45 0 0 1-1.45 1.4ZM20 20h-2.5v-5.6c0-1.46-.52-2.45-1.82-2.45-1 0-1.6.68-1.86 1.33-.1.24-.12.58-.12.92V20H11.2s.03-9.5 0-10.5H13.7v1.49c.33-.5 1.16-1.22 2.7-1.22 1.97 0 3.6 1.29 3.6 4.07V20Z" />
                </svg>
                <span>{t.linkedIn}</span>
              </a>

              <a
                href="https://calendly.com/aitheron/new-meeting"
                onClick={openCalendly}
                className={`whitespace-nowrap rounded-full bg-yellow-500 font-semibold text-black hover:bg-yellow-400 ${lang === "el" ? "px-2.5 py-1" : "px-3 py-1.5"}`}
              >
                {t.bookCall}
              </a>
              <LanguageSwitcher />
            </div>
          </nav>

          <div className="flex shrink-0 items-center gap-2 xl:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              aria-expanded={mobileOpen ? "true" : "false"}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h16v2H4z" />
              </svg>
            </button>
          </div>
        </div>

        <a
          href="tel:+302100140327"
          className="fixed bottom-4 right-4 z-[70] md:hidden inline-flex items-center gap-2 rounded-full bg-yellow-500/90 px-4 py-3 text-black font-semibold shadow-lg hover:bg-yellow-400 transition"
          aria-label={t.callMobileAria}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
          </svg>
          <span>{t.callUs}</span>
        </a>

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
                  aria-label={t.closeMenu}
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="sr-only">{t.closeMenu}</span>
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.17 12 2.89 5.71 4.3 4.29l6.29 6.3 6.29-6.3z" />
                  </svg>
                </button>
              </div>

              <nav className="grid gap-2 text-base">
                <ServicesMobileList onNavigate={() => setMobileOpen(false)} />
                <CaseStudiesMobileList onNavigate={() => setMobileOpen(false)} />
                <a href="#industries" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>{t.industries}</a>
                <a href="#why" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>{t.whyUs}</a>
                <a href="#partnerships" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>{t.partnerships}</a>
                <a href="#contact" className="rounded-lg px-3 py-2 hover:bg-white/10" onClick={() => setMobileOpen(false)}>{t.contact}</a>

                <a
                  href="tel:+302100140327"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 text-yellow-300 ring-1 ring-yellow-500/30 hover:bg-yellow-500/20"
                  onClick={() => setMobileOpen(false)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.36 11.36 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.36 11.36 0 0 0 .57 3.57 1 1 0 0 1-.24 1Z"/>
                  </svg>
                  <span>{t.businessInquiries} +30 210 0140327</span>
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
                    <span>{t.linkedIn}</span>
                  </a>

                  <a
                    href="https://calendly.com/aitheron/new-meeting"
                    onClick={(e) => { setMobileOpen(false); openCalendly(e); }}
                    className="rounded-xl bg-yellow-500 px-3 py-3 text-center font-semibold text-black hover:bg-yellow-400"
                  >
                    {t.bookFree}
                  </a>
                </div>
              </nav>
            </div>
          </div>
        )}
      </header>

      <section id="hero" className="relative scroll-mt-24 overflow-hidden">
        <div className="absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-6 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              {copy.heroTitleLead}<span className="text-yellow-400">{copy.heroTitleHighlight}</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-white/80">{copy.heroBody}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3" id="cta">
              <a
                href="https://calendly.com/aitheron/new-meeting"
                onClick={openCalendly}
                className="rounded-xl bg-yellow-500 px-5 py-3 text-base font-semibold text-black hover:bg-yellow-400"
              >
                {t.bookFree}
              </a>
              <a href="#services" className="rounded-xl bg-white/5 px-5 py-3 ring-1 ring-white/10 hover:bg-white/10">
                {copy.explore}
              </a>
              <button
                onClick={() => { setShowForm(true); setSuccess(false); setError(""); }}
                className="rounded-xl px-5 py-3 text-white/80 ring-1 ring-white/10 hover:bg-white/10"
              >
                {copy.proposal}
              </button>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-white/70 sm:grid-cols-2">
              {copy.heroBullets.map((item) => (
                <li key={item} className="flex items-center gap-2"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" /> {item}</li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-3xl bg-black overflow-hidden ring-1 ring-yellow-500/30 p-2 grid place-items-center">
              <img src={logoSrc} alt={t.logoAlt} className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 border-t border-white/10 bg-neutral-950/40">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.servicesTitle}</h2>
          <p className="mt-3 max-w-3xl text-white/80">{copy.servicesIntro}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {copy.serviceCards.map((card) => (
              <Card key={card.title} title={card.title} points={card.points} to={card.to} viewLabel={t.viewService} />
            ))}
          </div>

          <div className="mt-10 text-sm text-white/60">
            <p className="uppercase tracking-widest text-white/40">{copy.platformsLabel}</p>
            <p>{copy.platforms}</p>
          </div>
        </div>
      </section>

      <section id="case-studies" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.caseStudiesTitle}</h2>
              <p className="mt-3 text-white/80">{copy.caseStudiesIntro}</p>
            </div>
            <LocaleLink to={CASE_STUDIES_PATH} className="text-yellow-400 hover:text-yellow-300">
              {t.allCaseStudies}
            </LocaleLink>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {studies.map((study) => (
              <LocaleLink
                key={study.slug}
                to={caseStudyPath(study.slug)}
                className="block rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 hover:ring-yellow-500/40"
              >
                <p className="text-xs uppercase tracking-widest text-yellow-300">{study.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{study.title}</h3>
                <p className="mt-3 max-w-3xl text-sm text-white/80">{study.summary}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-yellow-400">{t.readCaseStudy}</span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>

      <PartnershipsSection />

      <section id="industries" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.industriesTitle}</h2>
          <p className="mt-3 max-w-3xl text-white/80">{copy.industriesIntro}</p>
          <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-white/80">
            {copy.industries.map((industry) => (
              <li key={industry.id} className={industry.className}>{industry.label}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="why" className="scroll-mt-24 border-t border-white/10 bg-neutral-950/30">
        <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.whyTitle}</h2>
            <ul className="mt-6 space-y-3 text-white/80">
              {copy.why.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl bg-yellow-600/10 p-6 ring-1 ring-yellow-500/30">
            <h3 className="text-lg font-semibold text-yellow-300">{copy.engageTitle}</h3>
            <ol className="mt-3 list-decimal pl-5 text-white/80 space-y-1">
              {copy.engage.map((item) => <li key={item}>{item}</li>)}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.faqTitle}</h2>
          <p className="mt-3 text-white/80">
            {copy.faqIntro}{" "}
            <LocaleLink to="/services/database-health-check" className="text-yellow-400 hover:text-yellow-300">
              {copy.faqLink}
            </LocaleLink>
            .
          </p>
          <HealthCheckFaq />
          <div className="mt-8">
            <a
              href="https://calendly.com/aitheron/new-meeting"
              onClick={openCalendly}
              className="inline-flex rounded-xl bg-yellow-500 px-5 py-3 text-base font-semibold text-black hover:bg-yellow-400"
            >
              {t.bookFree}
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-yellow-400">{copy.contactTitle}</h2>
          <p className="mt-3 text-white/80">{copy.contactBody}</p>
          <div className="mt-8">
            <a
              href="https://calendly.com/aitheron/new-meeting"
              onClick={openCalendly}
              className="inline-flex rounded-xl bg-yellow-500 px-8 py-4 text-lg font-semibold text-black hover:bg-yellow-400"
            >
              {t.bookFree}
            </a>
            <p className="mt-3 text-sm text-white/60">
              <a href="https://calendly.com/aitheron/new-meeting" onClick={openCalendly} className="text-yellow-400 hover:underline">
                calendly.com/aitheron/new-meeting
              </a>
              <span>{copy.contactNote}</span>
            </p>
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            {copy.contacts.map((card) => (
              <ContactCard key={card.kind} kind={card.kind} label={card.label} value={card.value} />
            ))}
          </div>
          <div className="mt-6">
            <button
              onClick={() => { setShowForm(true); setSuccess(false); setError(""); }}
              className="rounded-xl bg-white/5 px-6 py-3 ring-1 ring-white/10 text-white/80 hover:bg-white/10"
            >
              {copy.proposalInstead}
            </button>
          </div>
          <a
            href="#hero"
            className="mt-8 inline-block rounded-xl bg-yellow-500/20 px-6 py-3 ring-1 ring-yellow-500/40 text-yellow-200 hover:bg-yellow-500/30"
          >
            {t.backToTop}
          </a>
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-lg rounded-2xl bg-neutral-900 p-6 ring-1 ring-yellow-500/40">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-yellow-300">{copy.form.title}</h3>
              <button onClick={() => setShowForm(false)} aria-label={t.close} className="text-white/60 hover:text-white">✕</button>
            </div>

            {success ? (
              <div className="mt-6 rounded-xl bg-green-600/15 p-4 ring-1 ring-green-600/30 text-green-200">
                {copy.form.success}
                <div className="mt-4 flex justify-end">
                  <button onClick={() => setShowForm(false)} className="rounded bg-white/10 px-4 py-2 text-white hover:bg-white/15">{t.close}</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <input required name="name" placeholder={copy.form.name} className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                  <input required type="email" name="email" placeholder={copy.form.email} className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                </div>
                <input name="company" placeholder={copy.form.company} className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />
                <textarea required name="message" rows={5} placeholder={copy.form.message} className="w-full rounded bg-black/40 p-2 ring-1 ring-white/10 focus:ring-yellow-500/50 outline-none" />

                <input type="hidden" name="_subject" value={copy.form.subject} />

                {error && <p className="text-red-300 text-sm">{error}</p>}

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="text-white/60 hover:text-white">{copy.form.cancel}</button>
                  <a href="https://calendly.com/aitheron/new-meeting" onClick={openCalendly} className="rounded bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400">{t.bookFree}</a>
                  <button
                    disabled={submitting}
                    type="submit"
                    className="rounded bg-yellow-500/20 px-4 py-2 text-yellow-200 ring-1 ring-yellow-500/40 hover:bg-yellow-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? copy.form.sending : copy.form.send}
                  </button>
                </div>
                <p className="text-xs text-white/50">{copy.form.privacy}</p>
              </form>
            )}
          </div>
        </div>
      )}

      <section id="legal" className="border-t border-white/10 bg-neutral-950/30">
        <div className="mx-auto max-w-5xl px-6 py-12 text-left text-white/70 space-y-4">
          <h2 className="text-xl font-semibold text-yellow-400">{copy.legalTitle}</h2>
          {copy.legal.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p>
            {copy.legalContact}
            <a href="mailto:contact@aitheron.gr" className="text-yellow-400 hover:underline ml-1">contact@aitheron.gr</a>.
          </p>
          <strong>{copy.legalCompanyLabel}</strong> {copy.legalCompany}
          <br />
          <strong>{copy.legalPhoneLabel}</strong> +30 210 0140327
          <br />
          <strong>{copy.legalWebsiteLabel}</strong> www.aitheron.gr
          <p className="text-sm text-white/50">{copy.legalAgree}</p>
        </div>
      </section>

      <footer className="border-t border-white/10 text-center text-xs text-white/60 py-8 space-y-4">
        <nav aria-label={t.servicesNav} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          {servicePageLinks(lang).map((link) => (
            <LocaleLink key={link.to} to={link.to} className="text-yellow-400 hover:text-yellow-300">{link.label}</LocaleLink>
          ))}
        </nav>
        <nav aria-label={t.caseStudiesNav} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm">
          <LocaleLink to={CASE_STUDIES_PATH} className="text-yellow-400 hover:text-yellow-300">{t.caseStudiesFooter}</LocaleLink>
        </nav>
        <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> <span className="font-semibold text-white">AITHERON</span>. {t.allRights}</p>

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
            <span>{t.followUsLinkedIn}</span>
          </a>
        </div>

        <p className="text-white/40 text-[10px]">{t.footerBlurb}</p>

        <p>
          <span className="font-semibold text-yellow-400">{t.businessInquiries}</span>
          <a href="tel:+302100140327" className="text-yellow-400 hover:underline ml-1">
            +30 210 0140327
          </a>
        </p>
      </footer>

      <CookieBanner />
    </div>
  );
}

function Card({ title, points, to, viewLabel }) {
  const body = (
    <>
      <h3 className="text-lg font-semibold text-yellow-300">{title}</h3>
      <ul className="mt-3 space-y-2 text-white/80 text-sm">
        {points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
      {to ? <span className="mt-4 inline-block text-sm font-semibold text-yellow-400">{viewLabel}</span> : null}
    </>
  );
  const className = `h-full rounded-3xl bg-white/5 p-6 ring-1 ring-white/10${to ? " block hover:ring-yellow-500/40" : ""}`;
  if (to) return <LocaleLink to={to} className={className}>{body}</LocaleLink>;
  return <div className={className}>{body}</div>;
}

function ContactCard({ kind, label, value }) {
  let content = value;

  if (kind === "email") {
    content = (
      <a href={`mailto:${value}`} className="text-white/90 hover:text-yellow-300 transition">
        {value}
      </a>
    );
  } else if (kind === "phone") {
    const telValue = value.replace(/\s+/g, "");
    content = (
      <a href={`tel:${telValue}`} className="text-white/90 hover:text-yellow-300 transition">
        {value}
      </a>
    );
  } else if (kind === "web") {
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
