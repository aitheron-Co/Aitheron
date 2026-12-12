// Azure, AWS, and Confluent service pages. English copy is unchanged.

const seeHow = { en: "See How We Engage", el: "Δείτε πώς συνεργαζόμαστε" };
const book = { en: "Book a Call", el: "Κλείστε κλήση" };

function ctas(assessment) {
  return {
    en: [
      { label: assessment.en, action: "assessment" },
      { label: seeHow.en, action: "engage" },
      { label: book.en, action: "calendly" },
    ],
    el: [
      { label: assessment.el, action: "assessment" },
      { label: seeHow.el, action: "engage" },
      { label: book.el, action: "calendly" },
    ],
  };
}

const cloudServices = {
  azure: {
    slug: "azure",
    en: {
      name: "Microsoft Azure & Fabric",
      sub: "Modern data estates, Fabric lakehouse, Purview governance, and Power BI dashboards.",
      bullets: [
        "Landing zone & security baseline (CAF)",
        "Migration: SQL Server, DB2, and Oracle → Azure SQL/MI",
        "Fabric Lakehouse, Notebooks, Power BI",
        "Purview governance, FinOps cost control",
      ],
      highlights: [
        {
          title: "Data Estate Modernization",
          items: [
            "Medallion data architecture on OneLake",
            "Reliable ingestion with ADF & pipelines",
            "Delta tables, notebooks, semantic models",
          ],
        },
        {
          title: "Security & Compliance",
          items: [
            "Azure RBAC, PIM, Key Vault, Defender",
            "Purview data catalog & lineage",
            "Policy-as-code and least-privilege",
          ],
        },
        {
          title: "Cost & Operability",
          items: [
            "Well-Architected Framework reviews",
            "FinOps controls & showback dashboards",
            "Observability: Logs, Metrics, Alerts",
          ],
        },
      ],
      packages: [
        { name: "Azure Readiness Assessment", desc: "2-week discovery of your current estate, risks, costs and a prioritized roadmap." },
        { name: "Fabric Pilot", desc: "4–6 weeks to stand up a lakehouse, ingest real data, and deliver a live Power BI dashboard." },
        { name: "Cost Governance Sprint", desc: "4 weeks to implement tagging, budgets, policies and 15–30% cost opportunities." },
      ],
    },
    el: {
      name: "Microsoft Azure και Fabric",
      sub: "Σύγχρονα περιβάλλοντα δεδομένων, lakehouse στο Fabric, διακυβέρνηση Purview και πίνακες Power BI.",
      bullets: [
        "Landing zone και βάση ασφάλειας (CAF)",
        "Μετάβαση: SQL Server, DB2 και Oracle → Azure SQL/MI",
        "Fabric Lakehouse, Notebooks, Power BI",
        "Διακυβέρνηση Purview, έλεγχος κόστους FinOps",
      ],
      highlights: [
        {
          title: "Εκσυγχρονισμός περιβάλλοντος δεδομένων",
          items: [
            "Αρχιτεκτονική δεδομένων Medallion στο OneLake",
            "Αξιόπιστη εισαγωγή με ADF και διοχετεύσεις",
            "Πίνακες Delta, notebooks, semantic models",
          ],
        },
        {
          title: "Ασφάλεια και συμμόρφωση",
          items: [
            "Azure RBAC, PIM, Key Vault, Defender",
            "Κατάλογος δεδομένων Purview και lineage",
            "Policy-as-code και ελάχιστα δικαιώματα",
          ],
        },
        {
          title: "Κόστος και λειτουργικότητα",
          items: [
            "Αξιολογήσεις Well-Architected Framework",
            "Έλεγχοι FinOps και πίνακες showback",
            "Παρατηρησιμότητα: αρχεία καταγραφής, μετρικές, ειδοποιήσεις",
          ],
        },
      ],
      packages: [
        { name: "Αξιολόγηση ετοιμότητας Azure", desc: "Ανακάλυψη 2 εβδομάδων για το τρέχον περιβάλλον, τους κινδύνους, το κόστος και έναν ιεραρχημένο οδικό χάρτη." },
        { name: "Πιλοτικό Fabric", desc: "4–6 εβδομάδες για να στηθεί ένα lakehouse, να εισαχθούν πραγματικά δεδομένα και να παραδοθεί ένας ζωντανός πίνακας Power BI." },
        { name: "Κύκλος διακυβέρνησης κόστους", desc: "4 εβδομάδες για εφαρμογή tagging, προϋπολογισμών, πολιτικών και ευκαιριών κόστους 15–30%." },
      ],
    },
    ctas: ctas({ en: "Request an Azure Assessment", el: "Ζητήστε αξιολόγηση Azure" }),
  },
  aws: {
    slug: "aws",
    en: {
      name: "AWS Data & Analytics",
      sub: "Lake Formation governance, Glue pipelines, Redshift/S3 analytics, and cost-optimized architectures.",
      bullets: [
        "Landing zone & org setup (Control Tower)",
        "ETL/ELT with AWS Glue & Lambda",
        "Data lake on S3 + Redshift for analytics",
        "Lake Formation governance & catalog",
      ],
      highlights: [
        {
          title: "Modern Data Platform on AWS",
          items: [
            "S3 data lake with ACID table formats",
            "Glue jobs, crawlers, workflows",
            "Redshift data warehouse & Spectrum",
          ],
        },
        {
          title: "Security & Compliance",
          items: [
            "IAM least-privilege, KMS, Secrets Manager",
            "Lake Formation permissions & column masking",
            "GuardDuty, Security Hub, CloudTrail",
          ],
        },
        {
          title: "Cost & Operability",
          items: [
            "Well-Architected + Cost Optimization",
            "Tagging, budgets, and anomaly detection",
            "CloudWatch/CloudWatch Synthetics & alarms",
          ],
        },
      ],
      packages: [
        { name: "AWS Data Readiness", desc: "2-week assessment of workloads, data flows, security posture and a practical roadmap." },
        { name: "S3 + Glue Pilot", desc: "4–6 weeks to stand up a governed data lake with Glue jobs and a Redshift analytics slice." },
        { name: "AWS FinOps Sprint", desc: "4 weeks to implement tagging, budgets, lifecycle policies and cost guardrails." },
      ],
    },
    el: {
      name: "Δεδομένα και ανάλυση AWS",
      sub: "Διακυβέρνηση Lake Formation, διοχετεύσεις Glue, ανάλυση Redshift/S3 και αρχιτεκτονικές βελτιστοποιημένες ως προς το κόστος.",
      bullets: [
        "Landing zone και ρύθμιση οργανισμού (Control Tower)",
        "ETL/ELT με AWS Glue και Lambda",
        "Data lake σε S3 και Redshift για ανάλυση",
        "Διακυβέρνηση και κατάλογος Lake Formation",
      ],
      highlights: [
        {
          title: "Σύγχρονη πλατφόρμα δεδομένων στο AWS",
          items: [
            "Data lake S3 με μορφές πινάκων ACID",
            "Εργασίες Glue, crawlers, ροές εργασίας",
            "Αποθήκη δεδομένων Redshift και Spectrum",
          ],
        },
        {
          title: "Ασφάλεια και συμμόρφωση",
          items: [
            "IAM ελάχιστων δικαιωμάτων, KMS, Secrets Manager",
            "Δικαιώματα Lake Formation και απόκρυψη στηλών",
            "GuardDuty, Security Hub, CloudTrail",
          ],
        },
        {
          title: "Κόστος και λειτουργικότητα",
          items: [
            "Well-Architected και βελτιστοποίηση κόστους",
            "Tagging, προϋπολογισμοί και ανίχνευση ανωμαλιών",
            "CloudWatch/CloudWatch Synthetics και ειδοποιήσεις",
          ],
        },
      ],
      packages: [
        { name: "Ετοιμότητα δεδομένων AWS", desc: "Αξιολόγηση 2 εβδομάδων για φόρτους, ροές δεδομένων, στάση ασφάλειας και πρακτικό οδικό χάρτη." },
        { name: "Πιλοτικό S3 και Glue", desc: "4–6 εβδομάδες για ένα data lake με διακυβέρνηση, εργασίες Glue και ένα τμήμα ανάλυσης Redshift." },
        { name: "Κύκλος FinOps AWS", desc: "4 εβδομάδες για tagging, προϋπολογισμούς, πολιτικές κύκλου ζωής και όρια κόστους." },
      ],
    },
    ctas: ctas({ en: "Request an AWS Assessment", el: "Ζητήστε αξιολόγηση AWS" }),
  },
  confluent: {
    slug: "confluent",
    en: {
      name: "Confluent (Apache Kafka) Streaming",
      sub: "Event-driven architectures, CDC pipelines, real-time analytics, and microservices with Confluent Cloud.",
      bullets: [
        "Kafka topics, schemas, producers/consumers",
        "Connectors for CDC and SaaS ingestion",
        "ksqlDB streaming transforms & enrichment",
        "Observability and platform governance",
      ],
      highlights: [
        {
          title: "Streaming Foundations",
          items: [
            "Topic design, partitions, retention policies",
            "Schema Registry & compatibility rules",
            "Client patterns and idempotency",
          ],
        },
        {
          title: "Data Integration & CDC",
          items: [
            "Confluent/Kafka Connect managed connectors",
            "Debezium CDC for relational sources",
            "Stream processing with ksqlDB",
          ],
        },
        {
          title: "Operate & Secure",
          items: [
            "RBAC, API keys, private networking",
            "Metrics, lag monitoring, dead-letter queues",
            "Throughput testing & capacity planning",
          ],
        },
      ],
      packages: [
        { name: "Streaming Readiness Workshop", desc: "1–2 weeks to identify real-time use cases, design topics, and a secure platform baseline." },
        { name: "CDC → Kafka Pilot", desc: "4–6 weeks to enable CDC from a source system, process with ksqlDB, and serve to consumers." },
        { name: "Streaming Ops Sprint", desc: "4 weeks to add observability, DLQs, governance, and performance guardrails." },
      ],
    },
    el: {
      name: "Ροές Confluent (Apache Kafka)",
      sub: "Αρχιτεκτονικές καθοδηγούμενες από συμβάντα, διοχετεύσεις CDC, ανάλυση σε πραγματικό χρόνο και μικροϋπηρεσίες με Confluent Cloud.",
      bullets: [
        "Θέματα Kafka, σχήματα, producers/consumers",
        "Συνδέσεις για CDC και εισαγωγή από SaaS",
        "Μετασχηματισμοί και εμπλουτισμός ροών με ksqlDB",
        "Παρατηρησιμότητα και διακυβέρνηση πλατφόρμας",
      ],
      highlights: [
        {
          title: "Βάσεις ροών",
          items: [
            "Σχεδιασμός θεμάτων, partitions, πολιτικές διατήρησης",
            "Schema Registry και κανόνες συμβατότητας",
            "Μοτίβα clients και idempotency",
          ],
        },
        {
          title: "Ενσωμάτωση δεδομένων και CDC",
          items: [
            "Διαχειριζόμενες συνδέσεις Confluent/Kafka Connect",
            "CDC με Debezium για σχεσιακές πηγές",
            "Επεξεργασία ροών με ksqlDB",
          ],
        },
        {
          title: "Λειτουργία και ασφάλεια",
          items: [
            "RBAC, κλειδιά API, ιδιωτική δικτύωση",
            "Μετρικές, παρακολούθηση lag, ουρές dead-letter",
            "Δοκιμές ρυθμού και σχεδιασμός χωρητικότητας",
          ],
        },
      ],
      packages: [
        { name: "Εργαστήριο ετοιμότητας ροών", desc: "1–2 εβδομάδες για εντοπισμό περιπτώσεων πραγματικού χρόνου, σχεδιασμό θεμάτων και ασφαλή βάση πλατφόρμας." },
        { name: "Πιλοτικό CDC → Kafka", desc: "4–6 εβδομάδες για ενεργοποίηση CDC από σύστημα πηγής, επεξεργασία με ksqlDB και διάθεση σε consumers." },
        { name: "Κύκλος λειτουργίας ροών", desc: "4 εβδομάδες για παρατηρησιμότητα, DLQ, διακυβέρνηση και όρια απόδοσης." },
      ],
    },
    ctas: ctas({ en: "Request a Streaming Assessment", el: "Ζητήστε αξιολόγηση ροών" }),
  },
};

export function getCloudService(slug, lang = "en") {
  const service = cloudServices[slug];
  if (!service) return undefined;
  return {
    slug: service.slug,
    ...service[lang],
    ctas: service.ctas[lang],
  };
}
