import { LocaleLink } from "../i18n/I18nProvider.jsx";
import { useI18n } from "../i18n/context.js";

const partners = {
  en: {
    heading: "Partnerships",
    intro:
      "Platforms used in client work. The names and marks identify those products. They are not partner badges, and no formal partnership is claimed.",
    items: [
      {
        name: "Microsoft",
        category: "Cloud",
        tagline: "Azure and Microsoft Fabric, when a database or analytics project needs them.",
        description: "Azure SQL, Fabric, Purview, and Power BI, where a project needs them.",
        cta: { label: "Azure services", href: "/services/azure" },
      },
      {
        name: "AWS",
        category: "Cloud",
        tagline: "AWS database and analytics services, when a project is already on AWS.",
        description: "Migration and data-platform work on AWS, in the same scope as the other database work.",
        cta: { label: "AWS services", href: "/services/aws" },
      },
      {
        name: "Confluent",
        category: "Streaming",
        tagline: "Kafka on Confluent, when a system needs event streaming.",
        description: "Streaming design, connectors, and change-data capture.",
        cta: { label: "Kafka services", href: "/services/confluent" },
        logoAlt: "Confluent logo",
      },
    ],
  },
  el: {
    heading: "Συνεργασίες",
    intro:
      "Πλατφόρμες που χρησιμοποιούνται σε εργασίες πελατών. Τα ονόματα και τα σήματα προσδιορίζουν αυτά τα προϊόντα. Δεν αποτελούν σήματα συνεργασίας και δεν προβάλλεται επίσημη συνεργασία.",
    items: [
      {
        name: "Microsoft",
        category: "Cloud",
        tagline: "Azure και Microsoft Fabric, όταν ένα έργο βάσης ή ανάλυσης τα χρειάζεται.",
        description: "Azure SQL, Fabric, Purview και Power BI, όπου ένα έργο τα χρειάζεται.",
        cta: { label: "Υπηρεσίες Azure", href: "/services/azure" },
      },
      {
        name: "AWS",
        category: "Cloud",
        tagline: "Υπηρεσίες βάσεων και ανάλυσης AWS, όταν ένα έργο είναι ήδη στο AWS.",
        description: "Εργασία μετάβασης και πλατφόρμας δεδομένων στο AWS, στο ίδιο εύρος με την υπόλοιπη εργασία βάσεων.",
        cta: { label: "Υπηρεσίες AWS", href: "/services/aws" },
      },
      {
        name: "Confluent",
        category: "Ροές",
        tagline: "Kafka στο Confluent, όταν ένα σύστημα χρειάζεται ροή συμβάντων.",
        description: "Σχεδιασμός ροών, συνδέσεις και καταγραφή αλλαγών δεδομένων.",
        cta: { label: "Υπηρεσίες Kafka", href: "/services/confluent" },
        logoAlt: "Λογότυπο Confluent",
      },
    ],
  },
};

function MicrosoftLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-8 w-8">
      <rect x="2" y="2" width="20" height="20" className="fill-current opacity-90" />
      <rect x="26" y="2" width="20" height="20" className="fill-current opacity-60" />
      <rect x="2" y="26" width="20" height="20" className="fill-current opacity-60" />
      <rect x="26" y="26" width="20" height="20" className="fill-current opacity-90" />
    </svg>
  );
}

function PartnerCard({ partner }) {
  const wide = partner.name === "Confluent";
  const logo = partner.name === "Microsoft"
    ? <MicrosoftLogo />
    : partner.name === "AWS"
      ? <div className="font-semibold text-xl tracking-tight">aws</div>
      : (
        <img
          src="/confluent-logo.png"
          alt={partner.logoAlt}
          className="block h-5 md:h-6 w-auto object-contain brightness-150 contrast-125"
        />
      );

  return (
    <article
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm transition hover:shadow-md"
      aria-label={partner.cardLabel}
    >
      <div
        className={
          wide
            ? "flex items-center justify-center h-12 w-32 rounded-xl bg-white/5 ring-1 ring-white/10 p-1.5"
            : "flex items-center justify-center h-12 w-12 rounded-xl bg-white/5 ring-1 ring-white/10 p-1.5"
        }
        aria-hidden="true"
      >
        {logo}
      </div>

      <h3 className="mt-4 text-lg font-semibold text-white">{partner.name}</h3>
      <p className="text-sm text-white/60">{partner.category}</p>

      <p className="mt-3 text-sm leading-6 text-white/80">{partner.tagline}</p>
      <p className="mt-2 text-sm leading-6 text-white/70">{partner.description}</p>

      {partner.cta && partner.cta.href && (
        <div className="mt-5">
          <LocaleLink
            to={partner.cta.href}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/10"
          >
            {partner.cta.label}
          </LocaleLink>
        </div>
      )}
    </article>
  );
}

export default function PartnershipsSection() {
  const { lang } = useI18n();
  const copy = partners[lang];
  const cardLabel = lang === "el" ? "κάρτα πλατφόρμας" : "platform card";

  return (
    <section
      id="partnerships"
      aria-labelledby="partnerships-heading"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="partnerships-heading" className="text-3xl font-semibold tracking-tight text-white">
          {copy.heading}
        </h2>
        <p className="mt-3 text-base leading-7 text-zinc-300">{copy.intro}</p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {copy.items.map((partner) => (
          <PartnerCard key={partner.name} partner={{ ...partner, cardLabel: `${partner.name} ${cardLabel}` }} />
        ))}
      </div>
    </section>
  );
}
