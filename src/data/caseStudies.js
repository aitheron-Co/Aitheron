// Public case-study listing. Do not put a client name in this file.

export const CASE_STUDIES_PATH = "/case-studies";

export const caseStudies = [
  {
    slug: "shipping-agency-oracle-platform",
    navLabel: "Shipping case study",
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
];

export function caseStudyPath(slug) {
  return `${CASE_STUDIES_PATH}/${slug}`;
}
