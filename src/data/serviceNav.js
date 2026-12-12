// Header, mobile menu, and footer all read this list.
// DBA pages are registered in src/seo.js, scripts/prerender.mjs, and public/sitemap.xml.

export const serviceNavLinks = [
  { to: "/services/oracle-dba", label: "Oracle Database DBA" },
  { to: "/services/sql-server-dba", label: "SQL Server DBA" },
  { to: "/services/db2-dba", label: "DB2 DBA" },
  { to: "/services/database-health-check", label: "Database health check" },
  { to: "/services/azure", label: "Microsoft Azure & Fabric" },
  { to: "/services/aws", label: "AWS Data & Analytics" },
  { to: "/services/confluent", label: "Confluent & Kafka" },
  { to: "/#services", label: "Services overview", emphasis: true },
];

export const servicePageLinks = serviceNavLinks.filter((link) => link.to.startsWith("/services/"));
