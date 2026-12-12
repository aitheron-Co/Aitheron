// Greek listing copy. Slugs and product names match the English list.

export const elCaseStudies = [
  {
    slug: "shipping-agency-oracle-platform",
    category: "Oracle",
    title: "Πλατφόρμα εφαρμογών Oracle για όμιλο ναυτιλιακών πρακτορείων",
    summary:
      "Το πρόγραμμα περιήγησης φτάνει στο ORDS και στο Jasper σε διακομιστή εφαρμογών, και στο Oracle Forms σε δικό του διακομιστή. Και τα δύο συνδέονται με το Oracle Database 26ai, όπου το APEX εκτελείται στη βάση.",
    stack: [
      "Oracle Database 26ai",
      "Oracle APEX",
      "Oracle REST Data Services (ORDS)",
      "Αναφορές Jasper",
      "Oracle Forms",
    ],
  },
  {
    slug: "sap-oracle-data-guard-dr",
    category: "Oracle Data Guard",
    title: "Αποκατάσταση από καταστροφή με Oracle Data Guard για βάση SAP",
    summary:
      "Για κατασκευαστή καταναλωτικών αγαθών, μια βάση standby σε ξεχωριστό χώρο αποκατάστασης από καταστροφή λαμβάνει redo από την κύρια, και ο Data Guard Broker διαχειρίζεται το switchover και το failover.",
    stack: [
      "Oracle Database",
      "Oracle Data Guard",
      "Oracle Data Guard Broker",
      "Βάση δεδομένων SAP",
    ],
  },
  {
    slug: "db2-hadr-tsamp-bank",
    category: "IBM DB2",
    title: "DB2 HADR με αυτοματοποιημένο failover TSAMP για τράπεζα",
    summary:
      "Για τράπεζα στην Ανατολική Αφρική, το DB2 HADR αναπαράγει τη βάση σε διακομιστή standby, και το TSAMP παρακολουθεί το σύμπλεγμα και αυτοματοποιεί το failover.",
    stack: [
      "IBM DB2",
      "DB2 HADR",
      "IBM Tivoli System Automation for Multiplatforms (TSAMP)",
    ],
  },
];
