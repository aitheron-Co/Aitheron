// Homepage copy. English strings match the previous page text.

const highlighted = "rounded-2xl bg-yellow-600/10 p-4 ring-1 ring-yellow-500/40 font-medium text-white";
const plain = "rounded-2xl bg-white/5 p-4 ring-1 ring-white/10";

function industries(items) {
  return items.map(([id, label, highlight]) => ({
    id,
    label,
    highlight,
    className: highlight ? highlighted : plain,
  }));
}

export const homeCopy = {
  en: {
    heroTitleLead: "Oracle, SQL Server and DB2 ",
    heroTitleHighlight: "DBA for maritime and shipping",
    heroBody:
      "AITHERON O.E. is an Oracle, SQL Server and DB2 consultancy for maritime and shipping companies. The work is administration, APEX, ORDS and Forms modernisation, Data Guard and high availability, DB2 HADR with TSAMP, and cloud database migration.",
    explore: "Explore Services",
    proposal: "Get a Proposal",
    heroBullets: [
      "Oracle, SQL Server and DB2",
      "Cloud database migration",
      "Monthly health checks",
      "Managed remote DBA",
    ],
    servicesTitle: "Services",
    servicesIntro:
      "Oracle, SQL Server and DB2 administration for production systems, cloud database migration, and ongoing remote support.",
    serviceCards: [
      {
        title: "Oracle Database",
        to: "/services/oracle-dba",
        points: [
          "Administration, including Oracle Database 26ai",
          "RAC, Data Guard and Broker, backup and RMAN",
          "APEX, ORDS, Forms, and Jasper reporting integration",
        ],
      },
      {
        title: "SQL Server",
        to: "/services/sql-server-dba",
        points: [
          "Always On, backups, and monitoring",
          "Performance and patching",
          "Migrations, including to a cloud database service",
        ],
      },
      {
        title: "DB2",
        to: "/services/db2-dba",
        points: [
          "DB2 LUW administration",
          "HADR and TSAMP automated failover",
          "Backup and recovery, performance tuning, and upgrades",
        ],
      },
      {
        title: "Monthly database health check",
        to: "/services/database-health-check",
        points: [
          "A remote review of availability, backups, space and growth, performance, and security and patch level",
          "A written report with prioritized recommendations",
          "A standing monthly check, or a single review",
        ],
      },
      {
        title: "Cloud database migration",
        points: [
          "Oracle, SQL Server and DB2 moves onto cloud database services",
          "Azure SQL, Amazon RDS, and Oracle Cloud, chosen for the workload",
          "Cutover planning and the handover after the move",
        ],
      },
      {
        title: "Managed DBA",
        points: [
          "Ongoing remote DBA support for Oracle, SQL Server and DB2",
          "Day-to-day administration, changes, and incident help",
          "Limited to the systems and hours agreed in advance",
        ],
      },
    ],
    platformsLabel: "Platforms",
    platforms:
      "Oracle Database, including 26ai, RAC, Data Guard, APEX, ORDS, and Forms • SQL Server, including Always On • DB2 LUW, HADR, and TSAMP • Cloud databases on Azure, AWS, and Oracle Cloud",
    caseStudiesTitle: "Case Studies",
    caseStudiesIntro:
      "Selected Oracle and DB2 work by AITHERON: an application platform, disaster recovery, and high availability.",
    industriesTitle: "Industries We Serve",
    industriesIntro:
      "Maritime and shipping IT is the focus, with Financial Services and Telecom & Media highlighted next. The same database work applies in the other industries listed here.",
    industries: industries([
      ["maritime", "Maritime / Shipping", true],
      ["finance", "Financial Services", true],
      ["telecom", "Telecom & Media", true],
      ["health", "Healthcare & Life Sciences", false],
      ["retail", "Retail & E-commerce", false],
      ["manufacturing", "Manufacturing & Supply Chain", false],
      ["public", "Public Sector (Greece & Cyprus)", false],
    ]),
    whyTitle: "Why AITHERON?",
    why: [
      "Oracle, SQL Server and DB2 administration, including databases that already run in the cloud.",
      "Monthly health checks and managed DBA support, as well as one-off project work.",
      "Based in Piraeus, with maritime and shipping systems as the focus.",
      "Remote work with companies in Greece and abroad.",
    ],
    engageTitle: "Ways to engage",
    engage: [
      "Monthly database health check",
      "Managed DBA — ongoing remote support",
      "A defined project, such as a migration, Data Guard, DB2 HADR, or an APEX, ORDS, or Forms change",
    ],
    faqTitle: "Database health check questions",
    faqIntro: "The monthly remote health check covers Oracle, SQL Server, and DB2.",
    faqLink: "Read the health check service",
    contactTitle: "Talk through a database question",
    contactBody: "AITHERON O.E. is based in Piraeus and works remotely with maritime and shipping companies.",
    contactNote: " · 30 minutes · no charge",
    proposalInstead: "Request a proposal instead",
    contacts: [
      { kind: "email", label: "Email", value: "contact@aitheron.gr" },
      { kind: "phone", label: "Business inquiries", value: "+30 210 0140327" },
      { kind: "web", label: "Web", value: "www.aitheron.gr" },
    ],
    form: {
      title: "Request a Proposal",
      success: "Thank you! Your request has been sent. We'll get back to you within one business day.",
      name: "Your name",
      email: "Email",
      company: "Company",
      message: "Project details, timelines, budgets...",
      subject: "AITHERON: Proposal Request",
      send: "Send",
      sending: "Sending…",
      cancel: "Cancel",
      privacy: "We respect your privacy. Your details are used only to contact you about this request.",
      submitFailed: "Submission failed. Please try again.",
      networkError: "Network error. Please try again.",
    },
    legalTitle: "Privacy Policy & Legal Notice",
    legal: [
      "AITHERON respects your privacy and complies with the EU General Data Protection Regulation (GDPR). We only collect the personal information that you voluntarily provide through our contact forms or business communications. This information is used exclusively for responding to your inquiries, preparing proposals, or maintaining a business relationship.",
      "We do not share, sell, or rent your data to any third parties. All submitted information is stored securely and only for as long as necessary for the purposes outlined above.",
    ],
    legalContact: "If you wish to request access to, correction, or deletion of your personal data, you may contact us at",
    legalCompanyLabel: "Company:",
    legalCompany: "AITHERON O.E. • Πλ. Ιπποδαμείας 8, Πειραιάς, Αττική, 18531, Greece • VAT: EL803032552",
    legalPhoneLabel: "Phone:",
    legalWebsiteLabel: "Website:",
    legalAgree:
      "By using this website, you agree to our Privacy Policy. This site may use cookies or analytics tools solely to understand aggregated traffic and improve user experience.",
  },
  el: {
    heroTitleLead: "Oracle, SQL Server και DB2 ",
    heroTitleHighlight: "DBA για τη ναυτιλία",
    heroBody:
      "Η AITHERON Ο.Ε. είναι εταιρεία συμβούλων Oracle, SQL Server και DB2 για ναυτιλιακές εταιρείες. Η εργασία είναι διαχείριση, εκσυγχρονισμός APEX, ORDS και Forms, Data Guard και υψηλή διαθεσιμότητα, DB2 HADR με TSAMP, και μετάβαση βάσεων δεδομένων στο cloud.",
    explore: "Δείτε τις υπηρεσίες",
    proposal: "Ζητήστε πρόταση",
    heroBullets: [
      "Oracle, SQL Server και DB2",
      "Μετάβαση βάσεων δεδομένων στο cloud",
      "Μηνιαίοι έλεγχοι υγείας",
      "Διαχειριζόμενο απομακρυσμένο DBA",
    ],
    servicesTitle: "Υπηρεσίες",
    servicesIntro:
      "Διαχείριση Oracle, SQL Server και DB2 για παραγωγικά συστήματα, μετάβαση βάσεων δεδομένων στο cloud και διαρκής απομακρυσμένη υποστήριξη.",
    serviceCards: [
      {
        title: "Oracle Database",
        to: "/services/oracle-dba",
        points: [
          "Διαχείριση, συμπεριλαμβανομένου του Oracle Database 26ai",
          "RAC, Data Guard και Broker, αντίγραφα ασφαλείας και RMAN",
          "APEX, ORDS, Forms και ενσωμάτωση αναφορών Jasper",
        ],
      },
      {
        title: "SQL Server",
        to: "/services/sql-server-dba",
        points: [
          "Always On, αντίγραφα ασφαλείας και παρακολούθηση",
          "Απόδοση και εφαρμογή patches",
          "Μεταβάσεις, συμπεριλαμβανομένης μετάβασης σε υπηρεσία βάσης στο cloud",
        ],
      },
      {
        title: "DB2",
        to: "/services/db2-dba",
        points: [
          "Διαχείριση DB2 LUW",
          "HADR και αυτοματοποιημένο failover με TSAMP",
          "Αντίγραφα ασφαλείας και αποκατάσταση, βελτιστοποίηση απόδοσης και αναβαθμίσεις",
        ],
      },
      {
        title: "Μηνιαίος έλεγχος υγείας βάσης δεδομένων",
        to: "/services/database-health-check",
        points: [
          "Απομακρυσμένη εξέταση διαθεσιμότητας, αντιγράφων ασφαλείας, χώρου και ανάπτυξης, απόδοσης, καθώς και ασφάλειας και επιπέδου patches",
          "Γραπτή αναφορά με ιεραρχημένες συστάσεις",
          "Σταθερός μηνιαίος έλεγχος, ή ένας μεμονωμένος έλεγχος",
        ],
      },
      {
        title: "Μετάβαση βάσεων δεδομένων στο cloud",
        points: [
          "Μεταφορές Oracle, SQL Server και DB2 σε υπηρεσίες βάσεων δεδομένων στο cloud",
          "Azure SQL, Amazon RDS και Oracle Cloud, ανάλογα με τον φόρτο εργασίας",
          "Σχεδιασμός του cutover και παράδοση μετά τη μεταφορά",
        ],
      },
      {
        title: "Διαχειριζόμενο DBA",
        points: [
          "Διαρκής απομακρυσμένη υποστήριξη DBA για Oracle, SQL Server και DB2",
          "Καθημερινή διαχείριση, αλλαγές και βοήθεια σε συμβάντα",
          "Περιορίζεται στα συστήματα και στις ώρες που συμφωνούνται εκ των προτέρων",
        ],
      },
    ],
    platformsLabel: "Πλατφόρμες",
    platforms:
      "Oracle Database, συμπεριλαμβανομένων των 26ai, RAC, Data Guard, APEX, ORDS και Forms • SQL Server, συμπεριλαμβανομένου του Always On • DB2 LUW, HADR και TSAMP • Βάσεις στο cloud σε Azure, AWS και Oracle Cloud",
    caseStudiesTitle: "Μελέτες περίπτωσης",
    caseStudiesIntro:
      "Επιλεγμένη εργασία Oracle και DB2 της AITHERON: πλατφόρμα εφαρμογών, αποκατάσταση από καταστροφή και υψηλή διαθεσιμότητα.",
    industriesTitle: "Κλάδοι που εξυπηρετούμε",
    industriesIntro:
      "Η πληροφορική της ναυτιλίας είναι το επίκεντρο, και ακολουθούν οι χρηματοοικονομικές υπηρεσίες και οι τηλεπικοινωνίες και τα μέσα. Η ίδια εργασία βάσεων ισχύει και στους υπόλοιπους κλάδους που αναφέρονται εδώ.",
    industries: industries([
      ["maritime", "Ναυτιλία", true],
      ["finance", "Χρηματοοικονομικές υπηρεσίες", true],
      ["telecom", "Τηλεπικοινωνίες και μέσα", true],
      ["health", "Υγεία και βιοεπιστήμες", false],
      ["retail", "Λιανεμπόριο και ηλεκτρονικό εμπόριο", false],
      ["manufacturing", "Βιομηχανία και εφοδιαστική αλυσίδα", false],
      ["public", "Δημόσιος τομέας (Ελλάδα και Κύπρος)", false],
    ]),
    whyTitle: "Γιατί η AITHERON;",
    why: [
      "Διαχείριση Oracle, SQL Server και DB2, συμπεριλαμβανομένων βάσεων που ήδη λειτουργούν στο cloud.",
      "Μηνιαίοι έλεγχοι υγείας και διαχειριζόμενη υποστήριξη DBA, καθώς και μεμονωμένα έργα.",
      "Έδρα στον Πειραιά, με επίκεντρο τα ναυτιλιακά συστήματα.",
      "Απομακρυσμένη εργασία με εταιρείες στην Ελλάδα και στο εξωτερικό.",
    ],
    engageTitle: "Τρόποι συνεργασίας",
    engage: [
      "Μηνιαίος έλεγχος υγείας βάσης δεδομένων",
      "Διαχειριζόμενο DBA — διαρκής απομακρυσμένη υποστήριξη",
      "Καθορισμένο έργο, όπως μετάβαση, Data Guard, DB2 HADR ή αλλαγή σε APEX, ORDS ή Forms",
    ],
    faqTitle: "Ερωτήσεις για τον έλεγχο υγείας βάσης δεδομένων",
    faqIntro: "Ο μηνιαίος απομακρυσμένος έλεγχος υγείας καλύπτει Oracle, SQL Server και DB2.",
    faqLink: "Διαβάστε την υπηρεσία ελέγχου υγείας",
    contactTitle: "Συζητήστε ένα θέμα βάσης δεδομένων",
    contactBody: "Η AITHERON Ο.Ε. έχει έδρα στον Πειραιά και εργάζεται απομακρυσμένα με ναυτιλιακές εταιρείες.",
    contactNote: " · 30 λεπτά · χωρίς χρέωση",
    proposalInstead: "Ζητήστε πρόταση εναλλακτικά",
    contacts: [
      { kind: "email", label: "Ηλ. ταχυδρομείο", value: "contact@aitheron.gr" },
      { kind: "phone", label: "Επαγγελματικά αιτήματα", value: "+30 210 0140327" },
      { kind: "web", label: "Ιστότοπος", value: "www.aitheron.gr" },
    ],
    form: {
      title: "Αίτημα πρότασης",
      success: "Ευχαριστούμε! Το αίτημά σας στάλθηκε. Θα επικοινωνήσουμε μαζί σας εντός μίας εργάσιμης ημέρας.",
      name: "Το όνομά σας",
      email: "Ηλεκτρονικό ταχυδρομείο",
      company: "Εταιρεία",
      message: "Στοιχεία έργου, χρονοδιάγραμμα, προϋπολογισμός...",
      subject: "AITHERON: Αίτημα πρότασης",
      send: "Αποστολή",
      sending: "Αποστολή…",
      cancel: "Ακύρωση",
      privacy: "Σεβόμαστε το απόρρητό σας. Τα στοιχεία σας χρησιμοποιούνται μόνο για να επικοινωνήσουμε μαζί σας σχετικά με αυτό το αίτημα.",
      submitFailed: "Η υποβολή απέτυχε. Δοκιμάστε ξανά.",
      networkError: "Σφάλμα δικτύου. Δοκιμάστε ξανά.",
    },
    legalTitle: "Πολιτική απορρήτου και νομική σημείωση",
    legal: [
      "Η AITHERON σέβεται το απόρρητό σας και συμμορφώνεται με τον Γενικό Κανονισμό Προστασίας Δεδομένων της ΕΕ (GDPR). Συλλέγουμε μόνο τα προσωπικά στοιχεία που παρέχετε οικειοθελώς μέσω των φορμών επικοινωνίας ή της επαγγελματικής επικοινωνίας. Τα στοιχεία αυτά χρησιμοποιούνται αποκλειστικά για να απαντάμε στα αιτήματά σας, να ετοιμάζουμε προτάσεις ή να διατηρούμε επιχειρηματική σχέση.",
      "Δεν κοινοποιούμε, δεν πωλούμε και δεν εκμισθώνουμε τα δεδομένα σας σε τρίτους. Όλες οι πληροφορίες που υποβάλλετε αποθηκεύονται με ασφάλεια και μόνο για όσο διάστημα απαιτείται για τους σκοπούς που αναφέρονται παραπάνω.",
    ],
    legalContact: "Αν επιθυμείτε πρόσβαση, διόρθωση ή διαγραφή των προσωπικών σας δεδομένων, μπορείτε να επικοινωνήσετε μαζί μας στο",
    legalCompanyLabel: "Εταιρεία:",
    legalCompany: "AITHERON Ο.Ε. • Πλ. Ιπποδαμείας 8, Πειραιάς, Αττική, 18531, Ελλάδα • ΑΦΜ: EL803032552",
    legalPhoneLabel: "Τηλέφωνο:",
    legalWebsiteLabel: "Ιστότοπος:",
    legalAgree:
      "Με τη χρήση αυτού του ιστότοπου αποδέχεστε την Πολιτική Απορρήτου. Ο ιστότοπος μπορεί να χρησιμοποιεί cookies ή εργαλεία αναλυτικών αποκλειστικά για την κατανόηση συγκεντρωτικής επισκεψιμότητας και τη βελτίωση της εμπειρίας.",
  },
};
