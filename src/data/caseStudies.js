// Public case-study listing. Do not put a client name in this file.

export const CASE_STUDIES_PATH = "/case-studies";

export const caseStudies = [
  {
    slug: "shipping-agency-oracle-platform",
    navLabel: "Shipping case study",
    title: "Oracle application platform for a shipping agency group",
    summary:
      "ORDS and Jasper run on an application server. Oracle Database 26ai and APEX run on the database server, and APEX talks to the database directly. Oracle Forms is a future phase.",
    stack: [
      "Oracle Database 26ai",
      "Oracle APEX",
      "Oracle REST Data Services (ORDS)",
      "Jasper reports",
    ],
    futurePhase: "Oracle Forms",
  },
];

export function caseStudyPath(slug) {
  return `${CASE_STUDIES_PATH}/${slug}`;
}
