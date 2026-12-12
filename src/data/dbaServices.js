// Public DBA service pages. Slugs must match serviceMetas in src/seo.js.
// Case study links are slugs from src/data/caseStudies.js. Do not name clients.

import { healthCheckFaq } from "./healthCheckFaq.js";
import { elDbaServices } from "./el/dbaServices.js";

const audience = {
  lead: "Maritime and shipping companies come first. The same work is also for financial services and for telecom and media.",
  groups: [
    { name: "Maritime and shipping", primary: true },
    { name: "Financial services", primary: false },
    { name: "Telecom and media", primary: false },
  ],
};

const administrationSteps = [
  "Book a free 30-minute call and describe the databases and the work you need.",
  "Agree the scope: which systems, what will be done, and how remote access is provided.",
  "AITHERON O.E. carries out the work remotely.",
  "You receive a note of what was done, and any follow-up that was agreed on the call.",
];

export const dbaServices = [
  {
    slug: "oracle-dba",
    headline: "Oracle Database administration",
    intro:
      "AITHERON O.E. administers Oracle Database for production systems, including Oracle Database 26ai.",
    included: [
      "Oracle Database administration, including Oracle Database 26ai",
      "Oracle Real Application Clusters (RAC)",
      "Oracle Data Guard and Data Guard Broker",
      "Oracle REST Data Services (ORDS)",
      "Oracle APEX",
      "Oracle Forms",
      "Jasper reporting integration",
      "Upgrades and migrations",
      "Backup and recovery with RMAN",
      "Performance",
      "Security and patching",
    ],
    audience,
    steps: administrationSteps,
    caseStudySlugs: ["shipping-agency-oracle-platform", "sap-oracle-data-guard-dr"],
    caseStudyIntro: "Oracle work published on this site.",
    serviceType: [
      "Oracle Database administration",
      "Oracle Database 26ai",
      "Oracle RAC",
      "Oracle Data Guard",
      "Oracle Data Guard Broker",
      "Oracle REST Data Services",
      "Oracle APEX",
      "Oracle Forms",
      "Jasper reporting integration",
      "RMAN backup and recovery",
    ],
  },
  {
    slug: "sql-server-dba",
    headline: "SQL Server administration",
    intro:
      "AITHERON O.E. administers SQL Server for production systems, including Always On, backups, performance, patching, migrations, and monitoring.",
    included: [
      "SQL Server administration",
      "Always On availability groups",
      "Backups and recovery",
      "Performance",
      "Patching",
      "Migrations, including to a cloud database service",
      "Monitoring",
    ],
    audience,
    steps: administrationSteps,
    caseStudySlugs: [],
    caseStudyIntro:
      "The case studies published on this site are Oracle and DB2 engagements. SQL Server work is discussed on a call.",
    serviceType: [
      "SQL Server administration",
      "SQL Server Always On",
      "SQL Server backup and recovery",
      "SQL Server performance",
      "SQL Server patching",
      "SQL Server migration",
      "SQL Server monitoring",
    ],
  },
  {
    slug: "db2-dba",
    headline: "DB2 administration",
    intro:
      "AITHERON O.E. administers DB2 for Linux, UNIX and Windows. The work covers DB2 LUW administration, HADR, TSAMP automated failover, backup and recovery, performance tuning, and upgrades.",
    included: [
      "DB2 LUW administration",
      "DB2 HADR",
      "TSAMP automated failover",
      "Backup and recovery",
      "Performance tuning",
      "Upgrades",
    ],
    audience,
    steps: administrationSteps,
    caseStudySlugs: ["db2-hadr-tsamp-bank"],
    caseStudyIntro: "DB2 HADR with TSAMP automated failover, as published on this site.",
    serviceType: [
      "DB2 LUW administration",
      "DB2 HADR",
      "TSAMP automated failover",
      "DB2 backup and recovery",
      "DB2 performance tuning",
      "DB2 upgrades",
    ],
  },
  {
    slug: "database-health-check",
    headline: "Monthly database health check",
    intro:
      "A monthly remote health check for Oracle, SQL Server, and DB2. AITHERON O.E. reviews availability, backups, space and growth, performance, and security and patch level, then sends a written report with prioritized recommendations. A single review can also be agreed.",
    included: [
      "Availability",
      "Backups",
      "Space and growth",
      "Performance",
      "Security and patch level",
      "A written report with prioritized recommendations",
    ],
    audience,
    steps: [
      "Book a free 30-minute call.",
      "Agree which Oracle, SQL Server, or DB2 databases are in scope, and how remote access is provided.",
      "AITHERON O.E. reviews availability, backups, space and growth, performance, and security and patch level.",
      "You receive a written report with prioritized recommendations.",
    ],
    caseStudySlugs: [
      "shipping-agency-oracle-platform",
      "sap-oracle-data-guard-dr",
      "db2-hadr-tsamp-bank",
    ],
    caseStudyIntro:
      "These published studies are Oracle and DB2 engagements. The health check itself covers Oracle, SQL Server, and DB2.",
    serviceType: [
      "Database health check",
      "Oracle Database health check",
      "SQL Server health check",
      "DB2 health check",
    ],
    faq: healthCheckFaq,
  },
];

const bySlug = Object.fromEntries(dbaServices.map((service) => [service.slug, service]));

export function getDbaService(slug, lang = "en") {
  const service = bySlug[slug];
  if (!service || lang !== "el") return service;
  const greek = elDbaServices[slug];
  return {
    ...service,
    ...greek,
    slug: service.slug,
    caseStudySlugs: service.caseStudySlugs,
    faq: service.faq ? greek.faq : undefined,
  };
}

export function isDbaService(slug) {
  return Object.prototype.hasOwnProperty.call(bySlug, slug);
}

export function serviceJsonLd(service, lang = "en") {
  const path = lang === "el" ? `/el/services/${service.slug}` : `/services/${service.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.headline,
    inLanguage: lang,
    serviceType: service.serviceType,
    provider: {
      "@type": "Organization",
      name: "AITHERON O.E.",
      url: "https://www.aitheron.gr/",
    },
    url: `https://www.aitheron.gr${path}`,
  };
}
