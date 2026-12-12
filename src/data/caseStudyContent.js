import { elCaseStudyContent } from "./el/caseStudyContent.js";

// Page content for the case studies that use the shared layout in
// src/pages/CaseStudyPage.jsx. Do not put a client name in this file.

export const caseStudyContent = {
  "sap-oracle-data-guard-dr": {
    lead:
      "AITHERON O.E. designs and builds an Oracle Data Guard disaster recovery solution for the Oracle database behind the SAP system of a consumer goods manufacturer. A standby database at a separate disaster recovery site receives redo from the primary database, and Data Guard Broker manages switchover and failover.",
    architectureIntro:
      "The solution has three parts: the primary database at the primary site, a standby database at a separate disaster recovery site, and Data Guard Broker, which manages the configuration.",
    blocks: [
      {
        title: "Primary site: the Oracle database behind SAP",
        body: "The Oracle database that the SAP system uses runs at the primary site. It generates the redo that Data Guard sends to the standby.",
      },
      {
        title: "Disaster recovery site: standby database",
        body: "The standby database runs at a separate site. It receives the redo from the primary database and applies it, so it stays a copy of the primary.",
      },
      {
        title: "Redo transport",
        body: "Data Guard sends redo from the primary database to the standby database at the disaster recovery site.",
      },
      {
        title: "Data Guard Broker",
        body: "Broker manages the Data Guard configuration as one unit. It carries out switchover, a controlled change of roles between the sites, and failover when the primary database is not available.",
      },
    ],
    did: [
      "Designs the Data Guard architecture across the primary site and the disaster recovery site.",
      "Builds the standby database at the disaster recovery site for the Oracle database behind SAP.",
      "Configures redo transport from the primary database to the standby database.",
      "Configures Data Guard Broker to manage switchover and failover.",
    ],
    delivers: [
      "A standby database at a separate site, kept current from the primary database through redo transport.",
      "Switchover for a controlled change of roles between the sites, and failover if the primary database is not available, both managed through Data Guard Broker.",
      "Disaster recovery for the SAP database that is held at a different site from the primary.",
    ],
    didHeading: "What AITHERON does",
    bookHeading: "Planning disaster recovery for an Oracle database?",
    bookText: "Book a call with AITHERON to talk through Oracle Data Guard and disaster recovery for your Oracle databases.",
    diagram: {
      id: "data-guard-diagram",
      heading: "How the disaster recovery solution fits together",
      description:
        "Two sites and a manager. The primary database at the primary site sends redo to the standby database at the disaster recovery site. Data Guard Broker manages both databases and carries out switchover and failover.",
      primary: {
        title: "Primary site",
        body: "The Oracle database behind the SAP system.",
        items: ["Primary Oracle database", "Generates redo"],
      },
      standby: {
        title: "Disaster recovery site",
        body: "A separate site that holds the standby database.",
        items: ["Standby Oracle database", "Applies redo"],
      },
      link: "Redo transport",
      controller: {
        arrowLeft: "Broker manages the primary",
        arrowRight: "Broker manages the standby",
        title: "Oracle Data Guard Broker",
        body: "Manages the Data Guard configuration.",
        items: ["Switchover: controlled change of roles", "Failover: standby takes over"],
      },
      legend: "Solid arrow: connection in this solution",
    },
  },
  "db2-hadr-tsamp-bank": {
    lead:
      "AITHERON O.E. configured IBM DB2 HADR (High Availability Disaster Recovery) with automated failover using IBM Tivoli System Automation for Multiplatforms (TSAMP) for a bank in East Africa. HADR replicates the database from a primary server to a standby server, and TSAMP monitors the cluster and fails the database over to the standby.",
    architectureIntro:
      "The configuration has three parts: a primary DB2 server, a standby DB2 server kept in step by HADR, and a TSAMP cluster that monitors both and automates failover.",
    blocks: [
      {
        title: "Primary DB2 server",
        body: "The primary server runs the DB2 database and handles the work. HADR sends its transaction log records to the standby.",
      },
      {
        title: "Standby DB2 server",
        body: "The standby server receives the log records from the primary and replays them, so its copy of the database stays in step with the primary.",
      },
      {
        title: "HADR replication",
        body: "HADR is the DB2 feature that keeps the standby database in step with the primary by shipping and replaying transaction log records.",
      },
      {
        title: "TSAMP cluster automation",
        body: "TSAMP monitors the DB2 database and the HADR roles on both servers. If the primary fails, TSAMP automates the failover so that the standby takes over the primary role.",
      },
    ],
    did: [
      "Configured DB2 HADR between a primary server and a standby server.",
      "Configured the TSAMP cluster that monitors the DB2 database and the HADR roles.",
      "Configured automated failover, so that TSAMP moves the primary role to the standby when the primary fails.",
    ],
    delivers: [
      "A standby database kept in step with the primary through HADR.",
      "Automated failover through TSAMP, so a primary failure does not wait for a manual takeover.",
      "A standby that is ready to take over, and a controlled takeover when the roles need to change on purpose.",
    ],
    didHeading: "What AITHERON did",
    bookHeading: "Planning high availability for DB2?",
    bookText: "Book a call with AITHERON to talk through DB2 HADR, TSAMP automation, and high availability for your databases.",
    diagram: {
      id: "db2-hadr-diagram",
      heading: "How the HADR and TSAMP configuration fits together",
      description:
        "Two DB2 servers and a cluster manager. HADR replicates the database from the primary server to the standby server. TSAMP monitors both servers and automates failover to the standby.",
      primary: {
        title: "Primary DB2 server",
        body: "Runs the DB2 database and handles the work.",
        items: ["DB2 database, HADR primary", "Sends log records"],
      },
      standby: {
        title: "Standby DB2 server",
        body: "Holds a copy of the database, ready to take over.",
        items: ["DB2 database, HADR standby", "Replays log records"],
      },
      link: "HADR replication",
      controller: {
        arrowLeft: "TSAMP monitors the primary",
        arrowRight: "TSAMP monitors the standby",
        title: "TSAMP cluster automation",
        body: "IBM Tivoli System Automation for Multiplatforms.",
        items: ["Monitors DB2 and the HADR roles", "Automates failover to the standby"],
      },
      legend: "Solid arrow: connection in this configuration",
    },
  },
};

export function getCaseStudyContent(slug, lang = "en") {
  if (lang === "el") return elCaseStudyContent[slug];
  return caseStudyContent[slug];
}
