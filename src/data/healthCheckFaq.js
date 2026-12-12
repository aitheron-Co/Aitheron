import { elHealthCheckFaq } from "./el/healthCheckFaq.js";

// Visible FAQ copy and FAQPage JSON-LD share this list.
// Do not add counts, prices, response times, or client names.

export const healthCheckFaq = [
  {
    question: "What does the database health check review?",
    answer:
      "AITHERON O.E. reviews availability, backups, space and growth, performance, and security and patch level for the databases in scope.",
  },
  {
    question: "Is the health check done remotely?",
    answer:
      "Yes. The review is remote. How access to the databases is provided is agreed before the check starts.",
  },
  {
    question: "What do you receive?",
    answer: "A written report of the review, with prioritized recommendations.",
  },
  {
    question: "Which databases can be included?",
    answer: "Oracle Database, SQL Server, and DB2.",
  },
  {
    question: "Who is the health check for?",
    answer:
      "Maritime and shipping companies first. It is also for financial services and for telecom and media companies.",
  },
  {
    question: "How do you start?",
    answer:
      "Book a free 30-minute call. Use that call to agree which databases are in scope and how remote access will work.",
  },
  {
    question: "How is this different from managed DBA support?",
    answer:
      "The health check is a review and a written report. Managed DBA is ongoing remote administration, limited to the systems and hours agreed in advance.",
  },
];

export function getHealthCheckFaq(lang = "en") {
  return lang === "el" ? elHealthCheckFaq : healthCheckFaq;
}

export function faqPageJsonLd(items, lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
