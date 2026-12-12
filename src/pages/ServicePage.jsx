import { useParams } from "react-router-dom";
import { useState } from "react";
import NotFound from "./NotFound.jsx";
import DbaServicePage from "./DbaServicePage.jsx";
import LanguageSwitcher from "../components/LanguageSwitcher.jsx";
import { isDbaService } from "../data/dbaServices.js";
import { getCloudService } from "../data/cloudServices.js";
import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";
import { ui } from "../i18n/ui.js";
import { getNotFoundMeta, getServiceMeta } from "../seo.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

const CAL_URL =
  "https://calendly.com/aitheron/new-meeting?background_color=000000&text_color=ffffff&primary_color=d4a017";

function ConfluentPulse() {
  // A subtle animated network of dots/lines
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 800 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#00ffff" />
            <stop offset="100%" stopColor="#66ccff" />
          </linearGradient>
        </defs>
        {/* flowing lines */}
        <path d="M0,200 C150,150 250,250 400,200 C550,150 650,250 800,200" stroke="url(#g)" fill="none">
          <animate
            attributeName="d"
            dur="6s"
            repeatCount="indefinite"
            values="
              M0,200 C150,150 250,250 400,200 C550,150 650,250 800,200;
              M0,210 C150,120 250,280 400,190 C550,220 650,160 800,210;
              M0,200 C150,150 250,250 400,200 C550,150 650,250 800,200
            "
          />
        </path>
        {/* dots */}
        {[...Array(30)].map((_, i) => {
          const x = (i * 27) % 800;
          const y = 180 + Math.sin(i) * 40;
          return <circle key={i} cx={x} cy={y} r="2" fill="url(#g)">
            <animate attributeName="cy" dur="4s" values={`${y};${y+8};${y}`} repeatCount="indefinite" />
          </circle>;
        })}
      </svg>
    </div>
  );
}

// Simple, lightweight Kafka flow card with animated arrows
function KafkaQuickDiagram({ copy }) {
  return (
    <div className="mt-8 rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
      <h3 className="text-lg font-semibold text-cyan-300">{copy.kafkaTitle}</h3>
      <p className="mt-1 text-sm text-white/70">{copy.kafkaIntro}</p>

      <div className="relative mt-5 grid grid-cols-1 gap-4 md:grid-cols-3 items-center">
        <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
          <p className="text-sm font-medium text-white/80 mb-2">{copy.kafkaProducers}</p>
          <ul className="text-sm text-white/70 space-y-1 list-disc pl-4">
            {copy.kafkaProducerItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>

        {/* Center: Topics with animated arrows */}
        <div className="relative rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10 overflow-hidden">
          <p className="text-sm font-medium text-white/80 mb-2">{copy.kafkaTopics}</p>
          <div className="flex flex-wrap gap-2">
            {copy.kafkaTopicNames.map((name) => (
              <span key={name} className="rounded-lg bg-cyan-500/10 px-2 py-1 text-xs text-cyan-200 ring-1 ring-cyan-500/20">{name}</span>
            ))}
          </div>

          {/* animated arrows L→R and R→L for a subtle motion */}
          <svg className="pointer-events-none absolute inset-x-0 -bottom-1 h-8 opacity-40" viewBox="0 0 400 40" preserveAspectRatio="none">
            <defs>
              <linearGradient id="kafkaFlow" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#67e8f9" />
              </linearGradient>
              <marker id="arrowHead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L0,6 L6,3 z" fill="#67e8f9" />
              </marker>
            </defs>
            <path
              d="M10 20 C 120 10, 280 10, 390 20"
              stroke="url(#kafkaFlow)"
              strokeWidth="2"
              fill="none"
              markerEnd="url(#arrowHead)"
            >
              <animate attributeName="stroke-dashoffset" from="200" to="0" dur="2.5s" repeatCount="indefinite" />
              <animate attributeName="stroke-dasharray" values="2 6; 2 6" dur="2.5s" repeatCount="indefinite" />
            </path>
            <path
              d="M390 30 C 280 20, 120 20, 10 30"
              stroke="url(#kafkaFlow)"
              strokeWidth="1.5"
              opacity="0.6"
              fill="none"
              markerStart="url(#arrowHead)"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="200" dur="3s" repeatCount="indefinite" />
              <animate attributeName="stroke-dasharray" values="1 7; 1 7" dur="3s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>

        {/* Consumers */}
        <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
          <p className="text-sm font-medium text-white/80 mb-2">{copy.kafkaConsumers}</p>
          <ul className="text-sm text-white/70 space-y-1 list-disc pl-4">
            {copy.kafkaConsumerItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-white/60">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-2 w-5 rounded-sm bg-cyan-300/70" />
          {copy.kafkaFlow}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded bg-cyan-500/25 ring-1 ring-cyan-500/30" />
          {copy.kafkaTopic}
        </span>
      </div>
    </div>
  );
}


export default function ServicePage() {
  const { slug } = useParams();
  if (isDbaService(slug)) return <DbaServicePage />;
  return <CloudServicePage />;
}

function CloudServicePage() {
  const { slug } = useParams();
  const { lang, localize } = useI18n();
  const copy = ui[lang];
  const service = getCloudService(slug, lang);
  usePageMeta(service ? getServiceMeta(slug, lang) : getNotFoundMeta(lang));
  const [showCal, setShowCal] = useState(false);

  function openCalendly(e) {
    e?.preventDefault?.();
    if (window.Calendly?.initPopupWidget) {
      window.Calendly.initPopupWidget({ url: CAL_URL });
      return;
    }
    setShowCal(true);
  }

  function handleCTA(action) {
    if (action === "calendly") return openCalendly();
    if (action === "assessment") {
      window.location.href = localize("/#contact");
      return;
    }
    if (action === "engage") {
      const el = document.getElementById("engagement-model");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (!service) return <NotFound />;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top bar */}
      <header className="border-b border-white/10 px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <LocaleLink to="/" className="text-yellow-400 font-semibold hover:text-yellow-300">
            {copy.backToAitheron}
          </LocaleLink>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <LocaleLink to="/#partnerships" className="text-white/60 hover:text-white">
              {copy.partnerships}
            </LocaleLink>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        {/* Hero */}
<section className="relative rounded-3xl bg-white/[0.03] ring-1 ring-white/10 p-6 overflow-hidden">
  {service.slug === "confluent" && <ConfluentPulse />}

  <h1 className="text-3xl md:text-4xl font-extrabold text-cyan-400">
    {service.name}
  </h1>
  <p className="mt-3 text-white/80">{service.sub}</p>

  <ul className="mt-6 grid gap-2 text-sm text-white/80 relative">
    {service.bullets.map((b) => (
      <li key={b}>• {b}</li>
    ))}
  </ul>
</section>

        
{/* Kafka diagram under the hero */}
{service.slug === "confluent" && <KafkaQuickDiagram copy={copy} />}

        {/* Highlights */}
        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {service.highlights.map((box) => (
            <div
              key={box.title}
              className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10"
            >
              <h3 className="text-lg font-semibold text-yellow-300">{box.title}</h3>
              <ul className="mt-3 space-y-1 text-sm text-white/80">
                {box.items.map((it) => (
                  <li key={it}>• {it}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Engagement model */}
        <section id="engagement-model" className="mt-12">
          <h2 className="text-xl font-semibold text-yellow-300">{copy.howWeEngage}</h2>
          <ol className="mt-3 list-decimal pl-5 space-y-1 text-white/80">
            {copy.engageSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </section>

        {/* Packages */}
        <section className="mt-12">
          <h2 className="text-xl font-semibold text-yellow-300">{copy.packages}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {service.packages.map((p) => (
              <div key={p.name} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <h3 className="font-semibold text-white">{p.name}</h3>
                <p className="mt-2 text-sm text-white/80">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA buttons at the bottom */}
        <section className="mt-12 flex flex-wrap justify-center gap-3">
          {service.ctas.map((c) => (
            <button
              key={c.label}
              onClick={() => handleCTA(c.action)}
              className={
                c.action === "assessment"
                  ? "rounded-xl bg-yellow-500/20 px-5 py-3 ring-1 ring-yellow-500/40 text-yellow-200 hover:bg-yellow-500/30"
                  : "rounded-xl bg-white/5 px-5 py-3 ring-1 ring-white/10 hover:bg-white/10"
              }
            >
              {c.label}
            </button>
          ))}
        </section>
      </main>

      {/* Inline Calendly fallback (only if global widget not ready) */}
      {showCal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowCal(false)}
        >
          <div
            className="relative w-full max-w-2xl h-[80vh] rounded-2xl overflow-hidden ring-1 ring-yellow-500/30 bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={CAL_URL}
              title="Calendly"
              className="w-full h-full border-0"
              allow="camera; microphone; autoplay"
            />
            <button
              onClick={() => setShowCal(false)}
              className="absolute top-2 right-2 rounded-full bg-yellow-500/20 text-yellow-200 px-3 py-1 text-sm ring-1 ring-yellow-500/40 hover:bg-yellow-500/30"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
