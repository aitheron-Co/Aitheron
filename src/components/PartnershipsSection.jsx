import { Link } from "react-router-dom";

const partners = [
  {
    name: "Microsoft",
    category: "Cloud",
    tagline: "Azure and Microsoft Fabric, when a database or analytics project needs them.",
    description:
      "Azure SQL, Fabric, Purview, and Power BI, where a project needs them.",
    cta: { label: "Azure services", href: "/services/azure" },
    logo: (
      <svg viewBox="0 0 48 48" aria-hidden="true" className="h-8 w-8">
        <rect x="2" y="2" width="20" height="20" className="fill-current opacity-90" />
        <rect x="26" y="2" width="20" height="20" className="fill-current opacity-60" />
        <rect x="2" y="26" width="20" height="20" className="fill-current opacity-60" />
        <rect x="26" y="26" width="20" height="20" className="fill-current opacity-90" />
      </svg>
    ),
  },
  {
    name: "AWS",
    category: "Cloud",
    tagline: "AWS database and analytics services, when a project is already on AWS.",
    description:
      "Migration and data-platform work on AWS, in the same scope as the other database work.",
    cta: { label: "AWS services", href: "/services/aws" },
    logo: <div className="font-semibold text-xl tracking-tight">aws</div>,
  },
  {
    name: "Confluent",
    category: "Streaming",
    tagline: "Kafka on Confluent, when a system needs event streaming.",
    description:
      "Streaming design, connectors, and change-data capture.",
    cta: { label: "Kafka services", href: "/services/confluent" },
    logoWide: true,
    logo: (
      <img
        src="/confluent-logo.png"
        alt="Confluent logo"
        className="block h-5 md:h-6 w-auto object-contain brightness-150 contrast-125"
      />
    ),
  },
];

function PartnerCard({ partner }) {
  const wide = partner.logoWide;

  return (
    <article
      className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 shadow-sm transition hover:shadow-md"
      aria-label={`${partner.name} platform card`}
    >
      <div
        className={
          wide
            ? "flex items-center justify-center h-12 w-32 rounded-xl bg-white/5 ring-1 ring-white/10 p-1.5"
            : "flex items-center justify-center h-12 w-12 rounded-xl bg-white/5 ring-1 ring-white/10 p-1.5"
        }
        aria-hidden="true"
      >
        {partner.logo}
      </div>

      <h3 className="mt-4 text-lg font-semibold text-white">{partner.name}</h3>
      <p className="text-sm text-white/60">{partner.category}</p>

      <p className="mt-3 text-sm leading-6 text-white/80">{partner.tagline}</p>
      <p className="mt-2 text-sm leading-6 text-white/70">{partner.description}</p>

      {partner.cta && partner.cta.href && (
        <div className="mt-5">
          <Link
            to={partner.cta.href}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white/10"
          >
            {partner.cta.label}
          </Link>
        </div>
      )}
    </article>
  );
}

export default function PartnershipsSection() {
  return (
    <section
      id="partnerships"
      aria-labelledby="partnerships-heading"
      className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2 id="partnerships-heading" className="text-3xl font-semibold tracking-tight text-white">
          Partnerships
        </h2>
        <p className="mt-3 text-base leading-7 text-zinc-300">
          Platforms used in client work. The names and marks identify those products. They are not partner badges, and no formal partnership is claimed.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {partners.map((p) => (
          <PartnerCard key={p.name} partner={p} />
        ))}
      </div>
    </section>
  );
}
