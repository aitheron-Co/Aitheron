// Public case-study listing. Do not put a client name in this file.
// The header menu, the index page and the case study pages all read this list,
// so a new entry here appears in all of them. Add its meta in src/seo.js,
// its content in src/data/caseStudyContent.js (or a page component) and its
// marker in scripts/prerender.mjs.

import { elCaseStudies } from "./el/caseStudies.js";

export const CASE_STUDIES_PATH = "/case-studies";

export const caseStudies = [
  {
    slug: "shipping-agency-oracle-platform",
    category: "Oracle",
    title: "Oracle application platform for a shipping agency group",
    summary:
      "The browser reaches ORDS and Jasper on an application server, and Oracle Forms on its own server. Both connect to Oracle Database 26ai, where APEX runs in the database.",
    stack: [
      "Oracle Database 26ai",
      "Oracle APEX",
      "Oracle REST Data Services (ORDS)",
      "Jasper reports",
      "Oracle Forms",
    ],
  },
  {
    slug: "sap-oracle-data-guard-dr",
    category: "Oracle Data Guard",
    title: "Oracle Data Guard disaster recovery for an SAP database",
    summary:
      "For a consumer goods manufacturer, a standby database at a separate disaster recovery site receives redo from the primary, and Data Guard Broker manages switchover and failover.",
    stack: [
      "Oracle Database",
      "Oracle Data Guard",
      "Oracle Data Guard Broker",
      "SAP database",
    ],
  },
  {
    slug: "db2-hadr-tsamp-bank",
    category: "IBM DB2",
    title: "DB2 HADR with TSAMP automated failover for a bank",
    summary:
      "For a bank in East Africa, DB2 HADR replicates the database to a standby server, and TSAMP monitors the cluster and automates failover.",
    stack: [
      "IBM DB2",
      "DB2 HADR",
      "IBM Tivoli System Automation for Multiplatforms (TSAMP)",
    ],
  },
];

export function caseStudyPath(slug) {
  return `${CASE_STUDIES_PATH}/${slug}`;
}

export function getCaseStudies(lang = "en") {
  return lang === "el" ? elCaseStudies : caseStudies;
}
