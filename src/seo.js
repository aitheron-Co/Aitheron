// Page titles and descriptions. Keep each description at or under 160 characters.
// index.html homepage tags should match homeMeta (dev server, before prerender).

export const SITE_ORIGIN = "https://www.aitheron.gr";

export const OG_IMAGE = {
  url: `${SITE_ORIGIN}/images/banner.jpg`,
  type: "image/jpeg",
  width: "1200",
  height: "630",
  alt: "AITHERON — Oracle, SQL Server and DB2 DBA for maritime and shipping",
};

export const ogImageAlt = {
  en: OG_IMAGE.alt,
  el: "AITHERON — DBA Oracle, SQL Server και DB2 για τη ναυτιλία",
};

const keywords = {
  en: "Aitheron, Oracle DBA, SQL Server DBA, DB2 DBA, DB2 LUW, DB2 HADR, TSAMP, maritime, shipping, APEX, ORDS, Forms, Data Guard, cloud database migration, managed DBA, database health check",
  el: "Aitheron, DBA Oracle, DBA SQL Server, DBA DB2, DB2 LUW, DB2 HADR, TSAMP, ναυτιλία, APEX, ORDS, Forms, Data Guard, μετάβαση βάσης στο cloud, διαχειριζόμενο DBA, έλεγχος υγείας βάσης δεδομένων",
};

function elPath(enPath) {
  return enPath === "/" ? "/el" : `/el${enPath}`;
}

function page(path, title, description, lang, alternates) {
  return {
    path,
    title,
    description,
    robots: "index,follow",
    indexable: true,
    lang,
    alternates,
    keywords: keywords[lang],
    imageAlt: ogImageAlt[lang],
  };
}

function pair(enPath, enTitle, enDescription, elTitle, elDescription) {
  const alternates = { en: enPath, el: elPath(enPath) };
  return {
    en: page(enPath, enTitle, enDescription, "en", alternates),
    el: page(alternates.el, elTitle, elDescription, "el", alternates),
  };
}

const homePair = pair(
  "/",
  "AITHERON – Oracle, SQL Server and DB2 DBA for Shipping",
  "Oracle, SQL Server and DB2 DBA for maritime and shipping: monthly health checks, managed remote DBA, and cloud database migration.",
  "AITHERON – Oracle, SQL Server και DB2 DBA για τη ναυτιλία",
  "DBA Oracle, SQL Server και DB2 για τη ναυτιλία: μηνιαίοι έλεγχοι υγείας, διαχειριζόμενο απομακρυσμένο DBA και μετάβαση βάσεων στο cloud."
);

const servicePairs = {
  "oracle-dba": pair(
    "/services/oracle-dba",
    "Oracle Database DBA | AITHERON",
    "Oracle Database DBA for maritime and shipping: 26ai, RAC, Data Guard, ORDS, APEX, Forms, Jasper, RMAN, and patching.",
    "DBA Oracle Database | AITHERON",
    "DBA Oracle Database για τη ναυτιλία: 26ai, RAC, Data Guard, ORDS, APEX, Forms, Jasper, RMAN και εφαρμογή patches."
  ),
  "sql-server-dba": pair(
    "/services/sql-server-dba",
    "SQL Server DBA | AITHERON",
    "SQL Server DBA for maritime and shipping: Always On, backups, performance, patching, migrations, and monitoring.",
    "DBA SQL Server | AITHERON",
    "DBA SQL Server για τη ναυτιλία: Always On, αντίγραφα ασφαλείας, απόδοση, patches, μεταβάσεις και παρακολούθηση."
  ),
  "db2-dba": pair(
    "/services/db2-dba",
    "DB2 DBA | AITHERON",
    "DB2 DBA for maritime and shipping: DB2 LUW administration, HADR, TSAMP automated failover, backup, tuning, and upgrades.",
    "DBA DB2 | AITHERON",
    "DBA DB2 για τη ναυτιλία: διαχείριση DB2 LUW, HADR, αυτοματοποιημένο failover με TSAMP, αντίγραφα, βελτιστοποίηση και αναβαθμίσεις."
  ),
  "database-health-check": pair(
    "/services/database-health-check",
    "Database Health Check | AITHERON",
    "Monthly remote health check for Oracle, SQL Server and DB2: availability, backups, space, performance, and a written report.",
    "Έλεγχος υγείας βάσης δεδομένων | AITHERON",
    "Μηνιαίος απομακρυσμένος έλεγχος υγείας για Oracle, SQL Server και DB2: διαθεσιμότητα, αντίγραφα, χώρος, απόδοση και γραπτή αναφορά."
  ),
  azure: pair(
    "/services/azure",
    "Microsoft Azure & Fabric Services | AITHERON",
    "Azure landing zones, database migration, Fabric lakehouse, Purview governance, and Power BI.",
    "Υπηρεσίες Microsoft Azure και Fabric | AITHERON",
    "Landing zones στο Azure, μετάβαση βάσεων, lakehouse στο Fabric, διακυβέρνηση Purview και Power BI."
  ),
  aws: pair(
    "/services/aws",
    "AWS Data & Analytics Services | AITHERON",
    "AWS data lakes, Glue pipelines, Redshift analytics, Lake Formation governance, and FinOps.",
    "Υπηρεσίες δεδομένων και ανάλυσης AWS | AITHERON",
    "Data lakes στο AWS, διοχετεύσεις Glue, ανάλυση Redshift, διακυβέρνηση Lake Formation και FinOps."
  ),
  confluent: pair(
    "/services/confluent",
    "Confluent & Kafka Streaming Services | AITHERON",
    "Event-driven Kafka on Confluent Cloud, CDC pipelines, Schema Registry, and real-time analytics.",
    "Υπηρεσίες ροών Confluent και Kafka | AITHERON",
    "Kafka καθοδηγούμενο από συμβάντα στο Confluent Cloud, διοχετεύσεις CDC, Schema Registry και ανάλυση σε πραγματικό χρόνο."
  ),
};

const caseStudiesPair = pair(
  "/case-studies",
  "Case Studies | AITHERON",
  "Selected AITHERON case studies: an Oracle platform for a shipping agency group, Oracle Data Guard disaster recovery, and DB2 HADR with TSAMP.",
  "Μελέτες περίπτωσης | AITHERON",
  "Επιλεγμένες μελέτες περίπτωσης της AITHERON: πλατφόρμα Oracle για όμιλο ναυτιλιακών πρακτορείων, αποκατάσταση με Oracle Data Guard και DB2 HADR με TSAMP."
);

const caseStudyPairs = {
  "shipping-agency-oracle-platform": pair(
    "/case-studies/shipping-agency-oracle-platform",
    "Shipping Agency Oracle Platform | AITHERON",
    "Four-tier Oracle platform for a shipping agency group: ORDS and Jasper, an Oracle Forms server, and Database 26ai with APEX.",
    "Πλατφόρμα Oracle ναυτιλιακού πρακτορείου | AITHERON",
    "Πλατφόρμα Oracle τεσσάρων επιπέδων για όμιλο ναυτιλιακών πρακτορείων: ORDS και Jasper, διακομιστής Oracle Forms και Database 26ai με APEX."
  ),
  "sap-oracle-data-guard-dr": pair(
    "/case-studies/sap-oracle-data-guard-dr",
    "Oracle Data Guard DR for an SAP Database | AITHERON",
    "Oracle Data Guard disaster recovery for an SAP database: a standby at a separate DR site, with Data Guard Broker for switchover and failover.",
    "Oracle Data Guard για αποκατάσταση βάσης SAP | AITHERON",
    "Αποκατάσταση από καταστροφή με Oracle Data Guard για βάση SAP: standby σε ξεχωριστό χώρο DR, με Data Guard Broker για switchover και failover."
  ),
  "db2-hadr-tsamp-bank": pair(
    "/case-studies/db2-hadr-tsamp-bank",
    "DB2 HADR with TSAMP Automated Failover | AITHERON",
    "DB2 HADR with TSAMP automated failover for a bank in East Africa: a standby server kept in step by HADR, with TSAMP cluster automation.",
    "DB2 HADR με αυτοματοποιημένο failover TSAMP | AITHERON",
    "DB2 HADR με αυτοματοποιημένο failover TSAMP για τράπεζα στην Ανατολική Αφρική: standby σε συγχρονισμό μέσω HADR και αυτοματισμός TSAMP."
  ),
};

export const homeMeta = homePair.en;

export const serviceMetas = Object.fromEntries(
  Object.entries(servicePairs).map(([slug, value]) => [slug, value.en])
);

export const caseStudiesMeta = caseStudiesPair.en;

export const caseStudyMetas = Object.fromEntries(
  Object.entries(caseStudyPairs).map(([slug, value]) => [slug, value.en])
);

export function getHomeMeta(lang = "en") {
  return homePair[lang];
}

export function getServiceMeta(slug, lang = "en") {
  return servicePairs[slug]?.[lang];
}

export function getCaseStudiesMeta(lang = "en") {
  return caseStudiesPair[lang];
}

export function getCaseStudyMeta(slug, lang = "en") {
  return caseStudyPairs[slug]?.[lang];
}

export const notFoundMeta = {
  path: null,
  title: "Page not found | AITHERON",
  description: "The page you requested does not exist.",
  robots: "noindex, nofollow",
  indexable: false,
  lang: "en",
  keywords: keywords.en,
  imageAlt: ogImageAlt.en,
};

export const notFoundMetaEl = {
  path: null,
  title: "Η σελίδα δεν βρέθηκε | AITHERON",
  description: "Η σελίδα που ζητήσατε δεν υπάρχει.",
  robots: "noindex, nofollow",
  indexable: false,
  lang: "el",
  keywords: keywords.el,
  imageAlt: ogImageAlt.el,
};

export function getNotFoundMeta(lang = "en") {
  return lang === "el" ? notFoundMetaEl : notFoundMeta;
}

const pairs = [homePair, ...Object.values(servicePairs), caseStudiesPair, ...Object.values(caseStudyPairs)];

export const indexablePages = pairs.flatMap((item) => [item.en, item.el]);

export function absoluteUrl(path) {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}

const knowsAbout = {
  en: [
    "Oracle Database",
    "Oracle Database 26ai",
    "Oracle RAC",
    "Oracle Data Guard",
    "Oracle Data Guard Broker",
    "Oracle REST Data Services",
    "Oracle APEX",
    "Oracle Forms",
    "Jasper reporting",
    "RMAN",
    "SQL Server",
    "SQL Server Always On",
    "IBM DB2",
    "DB2 LUW",
    "DB2 HADR",
    "TSAMP",
    "Database backup and recovery",
    "Database performance tuning",
    "Database health check",
  ],
  el: [
    "Oracle Database",
    "Oracle Database 26ai",
    "Oracle RAC",
    "Oracle Data Guard",
    "Oracle Data Guard Broker",
    "Oracle REST Data Services",
    "Oracle APEX",
    "Oracle Forms",
    "Αναφορές Jasper",
    "RMAN",
    "SQL Server",
    "SQL Server Always On",
    "IBM DB2",
    "DB2 LUW",
    "DB2 HADR",
    "TSAMP",
    "Αντίγραφα ασφαλείας και αποκατάσταση βάσεων δεδομένων",
    "Βελτιστοποίηση απόδοσης βάσεων δεδομένων",
    "Έλεγχος υγείας βάσης δεδομένων",
  ],
};

const serviceTypes = {
  en: [
    "Oracle Database administration",
    "SQL Server administration",
    "DB2 LUW administration",
    "DB2 HADR",
    "TSAMP automated failover",
    "Database health check",
  ],
  el: [
    "Διαχείριση Oracle Database",
    "Διαχείριση SQL Server",
    "Διαχείριση DB2 LUW",
    "DB2 HADR",
    "Αυτοματοποιημένο failover με TSAMP",
    "Έλεγχος υγείας βάσης δεδομένων",
  ],
};

export function homeJsonLd(lang = "en") {
  const pageUrl = lang === "el" ? `${SITE_ORIGIN}/el` : `${SITE_ORIGIN}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "AITHERON",
        legalName: "AITHERON O.E.",
        description:
          lang === "el"
            ? "Εταιρεία συμβούλων DBA για Oracle, SQL Server και DB2, για ναυτιλιακές εταιρείες, συμπεριλαμβανομένης της μετάβασης βάσεων δεδομένων στο cloud και της απομακρυσμένης υποστήριξης DBA."
            : "Oracle, SQL Server and DB2 DBA consultancy for maritime and shipping companies, including cloud database migration and remote DBA support.",
        url: `${SITE_ORIGIN}/`,
        logo: `${SITE_ORIGIN}/logo.png`,
        sameAs: ["https://www.linkedin.com/company/aitheron"],
        knowsAbout: knowsAbout[lang],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "contact@aitheron.gr",
            areaServed: ["GR", "CY"],
            availableLanguage: ["en", "el"],
          },
        ],
      },
      {
        "@type": "Service",
        name: lang === "el" ? "Διαχείριση βάσεων δεδομένων" : "Database administration",
        inLanguage: lang,
        serviceType: serviceTypes[lang],
        provider: { "@id": `${SITE_ORIGIN}/#organization` },
        url: pageUrl,
      },
    ],
  };
}

for (const entry of [...indexablePages, notFoundMeta, notFoundMetaEl]) {
  if (entry.description.length > 160) {
    throw new Error(
      `Meta description is ${entry.description.length} characters (max 160) for ${entry.path ?? "not-found"}`
    );
  }
}
