// Header, mobile menu, and footer all read this list.
// DBA pages are registered in src/seo.js, scripts/prerender.mjs, and public/sitemap.xml.

export const serviceNavLinks = [
  { to: "/services/oracle-dba", en: "Oracle Database DBA", el: "DBA Oracle Database" },
  { to: "/services/sql-server-dba", en: "SQL Server DBA", el: "DBA SQL Server" },
  { to: "/services/db2-dba", en: "DB2 DBA", el: "DBA DB2" },
  { to: "/services/database-health-check", en: "Database health check", el: "Έλεγχος υγείας βάσης δεδομένων" },
  { to: "/services/azure", en: "Microsoft Azure & Fabric", el: "Microsoft Azure και Fabric" },
  { to: "/services/aws", en: "AWS Data & Analytics", el: "Δεδομένα και ανάλυση AWS" },
  { to: "/services/confluent", en: "Confluent & Kafka", el: "Confluent και Kafka" },
  { to: "/#services", en: "Services overview", el: "Επισκόπηση υπηρεσιών", emphasis: true },
];

export function navLinks(lang = "en") {
  return serviceNavLinks.map((link) => ({
    to: link.to,
    label: link[lang],
    emphasis: link.emphasis,
  }));
}

export function servicePageLinks(lang = "en") {
  return navLinks(lang).filter((link) => link.to.startsWith("/services/"));
}
