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

function page(path, title, description) {
  return {
    path,
    title,
    description,
    robots: "index,follow",
    indexable: true,
  };
}

export const homeMeta = page(
  "/",
  "AITHERON – Oracle, SQL Server and DB2 DBA for Shipping",
  "Oracle, SQL Server and DB2 DBA for maritime and shipping: monthly health checks, managed remote DBA, and cloud database migration."
);

export const serviceMetas = {
  "oracle-dba": page(
    "/services/oracle-dba",
    "Oracle Database DBA | AITHERON",
    "Oracle Database DBA for maritime and shipping: 26ai, RAC, Data Guard, ORDS, APEX, Forms, Jasper, RMAN, and patching."
  ),
  "sql-server-dba": page(
    "/services/sql-server-dba",
    "SQL Server DBA | AITHERON",
    "SQL Server DBA for maritime and shipping: Always On, backups, performance, patching, migrations, and monitoring."
  ),
  "db2-dba": page(
    "/services/db2-dba",
    "DB2 DBA | AITHERON",
    "DB2 DBA for maritime and shipping: DB2 LUW administration, HADR, TSAMP automated failover, backup, tuning, and upgrades."
  ),
  "database-health-check": page(
    "/services/database-health-check",
    "Database Health Check | AITHERON",
    "Monthly remote health check for Oracle, SQL Server and DB2: availability, backups, space, performance, and a written report."
  ),
  azure: page(
    "/services/azure",
    "Microsoft Azure & Fabric Services | AITHERON",
    "Azure landing zones, database migration, Fabric lakehouse, Purview governance, and Power BI."
  ),
  aws: page(
    "/services/aws",
    "AWS Data & Analytics Services | AITHERON",
    "AWS data lakes, Glue pipelines, Redshift analytics, Lake Formation governance, and FinOps."
  ),
  confluent: page(
    "/services/confluent",
    "Confluent & Kafka Streaming Services | AITHERON",
    "Event-driven Kafka on Confluent Cloud, CDC pipelines, Schema Registry, and real-time analytics."
  ),
};

export const caseStudiesMeta = page(
  "/case-studies",
  "Case Studies | AITHERON",
  "Selected AITHERON case studies: an Oracle platform for a shipping agency group, Oracle Data Guard disaster recovery, and DB2 HADR with TSAMP."
);

export const caseStudyMetas = {
  "shipping-agency-oracle-platform": page(
    "/case-studies/shipping-agency-oracle-platform",
    "Shipping Agency Oracle Platform | AITHERON",
    "Four-tier Oracle platform for a shipping agency group: ORDS and Jasper, an Oracle Forms server, and Database 26ai with APEX."
  ),
  "sap-oracle-data-guard-dr": page(
    "/case-studies/sap-oracle-data-guard-dr",
    "Oracle Data Guard DR for an SAP Database | AITHERON",
    "Oracle Data Guard disaster recovery for an SAP database: a standby at a separate DR site, with Data Guard Broker for switchover and failover."
  ),
  "db2-hadr-tsamp-bank": page(
    "/case-studies/db2-hadr-tsamp-bank",
    "DB2 HADR with TSAMP Automated Failover | AITHERON",
    "DB2 HADR with TSAMP automated failover for a bank in East Africa: a standby server kept in step by HADR, with TSAMP cluster automation."
  ),
};

export const notFoundMeta = {
  path: null,
  title: "Page not found | AITHERON",
  description: "The page you requested does not exist.",
  robots: "noindex, nofollow",
  indexable: false,
};

export const indexablePages = [
  homeMeta,
  ...Object.values(serviceMetas),
  caseStudiesMeta,
  ...Object.values(caseStudyMetas),
];

export function absoluteUrl(path) {
  if (!path || path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path}`;
}

for (const entry of [...indexablePages, notFoundMeta]) {
  if (entry.description.length > 160) {
    throw new Error(
      `Meta description is ${entry.description.length} characters (max 160) for ${entry.path ?? "not-found"}`
    );
  }
}
