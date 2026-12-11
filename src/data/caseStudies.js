// Public case-study listing. Do not put a client name in this file.

export const CASE_STUDIES_PATH = "/case-studies";

export const caseStudies = [
  {
    slug: "shipping-agency-oracle-platform",
    navLabel: "Shipping case study",
    title: "Oracle application platform for a global shipping agency group",
    summary:
      "Oracle APEX for the application UI, ORDS for the REST layer, and Oracle Database 26ai, with Jasper reports for document printing. Oracle Forms integration is the planned next phase.",
    stack: [
      "Oracle APEX",
      "Oracle REST Data Services (ORDS)",
      "Oracle Database 26ai",
      "Jasper reports",
    ],
    nextPhase: "Oracle Forms",
  },
];

export function caseStudyPath(slug) {
  return `${CASE_STUDIES_PATH}/${slug}`;
}
