import { elHealthCheckFaq } from "./healthCheckFaq.js";

const audience = {
  lead: "Οι ναυτιλιακές εταιρείες προηγούνται. Η ίδια εργασία αφορά επίσης τις χρηματοοικονομικές υπηρεσίες και τις τηλεπικοινωνίες και τα μέσα.",
  groups: [
    { name: "Ναυτιλία", primary: true },
    { name: "Χρηματοοικονομικές υπηρεσίες", primary: false },
    { name: "Τηλεπικοινωνίες και μέσα", primary: false },
  ],
};

const administrationSteps = [
  "Κλείστε μια δωρεάν κλήση 30 λεπτών και περιγράψτε τις βάσεις και την εργασία που χρειάζεστε.",
  "Συμφωνήστε το εύρος: ποια συστήματα, τι θα γίνει και πώς παρέχεται η απομακρυσμένη πρόσβαση.",
  "Η AITHERON Ο.Ε. εκτελεί την εργασία απομακρυσμένα.",
  "Λαμβάνετε σημείωμα για ό,τι έγινε, και όποια συνέχεια συμφωνήθηκε στην κλήση.",
];

export const elDbaServices = {
  "oracle-dba": {
    headline: "Διαχείριση Oracle Database",
    intro:
      "Η AITHERON Ο.Ε. διαχειρίζεται Oracle Database για παραγωγικά συστήματα, συμπεριλαμβανομένου του Oracle Database 26ai.",
    included: [
      "Διαχείριση Oracle Database, συμπεριλαμβανομένου του Oracle Database 26ai",
      "Oracle Real Application Clusters (RAC)",
      "Oracle Data Guard και Data Guard Broker",
      "Oracle REST Data Services (ORDS)",
      "Oracle APEX",
      "Oracle Forms",
      "Ενσωμάτωση αναφορών Jasper",
      "Αναβαθμίσεις και μεταβάσεις",
      "Αντίγραφα ασφαλείας και αποκατάσταση με RMAN",
      "Απόδοση",
      "Ασφάλεια και εφαρμογή patches",
    ],
    audience,
    steps: administrationSteps,
    caseStudyIntro: "Εργασία Oracle που έχει δημοσιευτεί σε αυτόν τον ιστότοπο.",
    serviceType: [
      "Διαχείριση Oracle Database",
      "Oracle Database 26ai",
      "Oracle RAC",
      "Oracle Data Guard",
      "Oracle Data Guard Broker",
      "Oracle REST Data Services",
      "Oracle APEX",
      "Oracle Forms",
      "Ενσωμάτωση αναφορών Jasper",
      "Αντίγραφα ασφαλείας και αποκατάσταση με RMAN",
    ],
  },
  "sql-server-dba": {
    headline: "Διαχείριση SQL Server",
    intro:
      "Η AITHERON Ο.Ε. διαχειρίζεται SQL Server για παραγωγικά συστήματα, συμπεριλαμβανομένων των Always On, αντιγράφων ασφαλείας, απόδοσης, patches, μεταβάσεων και παρακολούθησης.",
    included: [
      "Διαχείριση SQL Server",
      "Ομάδες διαθεσιμότητας Always On",
      "Αντίγραφα ασφαλείας και αποκατάσταση",
      "Απόδοση",
      "Εφαρμογή patches",
      "Μεταβάσεις, συμπεριλαμβανομένης μετάβασης σε υπηρεσία βάσης στο cloud",
      "Παρακολούθηση",
    ],
    audience,
    steps: administrationSteps,
    caseStudyIntro:
      "Οι μελέτες περίπτωσης που έχουν δημοσιευτεί σε αυτόν τον ιστότοπο είναι συνεργασίες Oracle και DB2. Η εργασία SQL Server συζητείται σε κλήση.",
    serviceType: [
      "Διαχείριση SQL Server",
      "SQL Server Always On",
      "Αντίγραφα ασφαλείας και αποκατάσταση SQL Server",
      "Απόδοση SQL Server",
      "Εφαρμογή patches SQL Server",
      "Μετάβαση SQL Server",
      "Παρακολούθηση SQL Server",
    ],
  },
  "db2-dba": {
    headline: "Διαχείριση DB2",
    intro:
      "Η AITHERON Ο.Ε. διαχειρίζεται DB2 για Linux, UNIX και Windows. Η εργασία καλύπτει διαχείριση DB2 LUW, HADR, αυτοματοποιημένο failover με TSAMP, αντίγραφα ασφαλείας και αποκατάσταση, βελτιστοποίηση απόδοσης και αναβαθμίσεις.",
    included: [
      "Διαχείριση DB2 LUW",
      "DB2 HADR",
      "Αυτοματοποιημένο failover με TSAMP",
      "Αντίγραφα ασφαλείας και αποκατάσταση",
      "Βελτιστοποίηση απόδοσης",
      "Αναβαθμίσεις",
    ],
    audience,
    steps: administrationSteps,
    caseStudyIntro: "DB2 HADR με αυτοματοποιημένο failover TSAMP, όπως έχει δημοσιευτεί σε αυτόν τον ιστότοπο.",
    serviceType: [
      "Διαχείριση DB2 LUW",
      "DB2 HADR",
      "Αυτοματοποιημένο failover με TSAMP",
      "Αντίγραφα ασφαλείας και αποκατάσταση DB2",
      "Βελτιστοποίηση απόδοσης DB2",
      "Αναβαθμίσεις DB2",
    ],
  },
  "database-health-check": {
    headline: "Μηνιαίος έλεγχος υγείας βάσης δεδομένων",
    intro:
      "Μηνιαίος απομακρυσμένος έλεγχος υγείας για Oracle, SQL Server και DB2. Η AITHERON Ο.Ε. εξετάζει τη διαθεσιμότητα, τα αντίγραφα ασφαλείας, τον χώρο και την ανάπτυξη, την απόδοση, καθώς και την ασφάλεια και το επίπεδο patches, και στέλνει γραπτή αναφορά με ιεραρχημένες συστάσεις. Μπορεί επίσης να συμφωνηθεί ένας μεμονωμένος έλεγχος.",
    included: [
      "Διαθεσιμότητα",
      "Αντίγραφα ασφαλείας",
      "Χώρος και ανάπτυξη",
      "Απόδοση",
      "Ασφάλεια και επίπεδο patches",
      "Γραπτή αναφορά με ιεραρχημένες συστάσεις",
    ],
    audience,
    steps: [
      "Κλείστε μια δωρεάν κλήση 30 λεπτών.",
      "Συμφωνήστε ποιες βάσεις Oracle, SQL Server ή DB2 εντάσσονται στο εύρος και πώς παρέχεται η απομακρυσμένη πρόσβαση.",
      "Η AITHERON Ο.Ε. εξετάζει τη διαθεσιμότητα, τα αντίγραφα ασφαλείας, τον χώρο και την ανάπτυξη, την απόδοση, καθώς και την ασφάλεια και το επίπεδο patches.",
      "Λαμβάνετε γραπτή αναφορά με ιεραρχημένες συστάσεις.",
    ],
    caseStudyIntro:
      "Αυτές οι δημοσιευμένες μελέτες είναι συνεργασίες Oracle και DB2. Ο ίδιος ο έλεγχος υγείας καλύπτει Oracle, SQL Server και DB2.",
    serviceType: [
      "Έλεγχος υγείας βάσης δεδομένων",
      "Έλεγχος υγείας Oracle Database",
      "Έλεγχος υγείας SQL Server",
      "Έλεγχος υγείας DB2",
    ],
    faq: elHealthCheckFaq,
  },
};
