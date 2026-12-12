// Shipping-agency case study. The page layout is specific, so the copy lives here.

export const shippingCaseStudy = {
  en: {
    lead: [
      "AITHERON designed the architecture and did the installation and configuration of an Oracle application platform for a shipping agency group.",
      "The browser reaches ORDS and Jasper on an application server, and Oracle Forms on its own server.",
      "Both servers connect to the database server, where Oracle Database 26ai and Oracle APEX run.",
      "APEX talks to the database directly.",
    ],
    challengeTitle: "The challenge",
    challenge:
      "The architecture was outdated. That was first a licensing and security problem. Second, every component was installed together on a single server: Oracle APEX, Oracle Forms, Oracle Database, Jasper, and ORDS.",
    architectureTitle: "Architecture",
    architectureIntro:
      "The installation is four tiers: the browser, an application server for ORDS and Jasper, an Oracle Forms server, and a database server for Oracle Database 26ai with APEX.",
    tiers: [
      {
        title: "Users / browser",
        body: "People use a web browser. From there they reach ORDS on the application server and Oracle Forms on its own server.",
      },
      {
        title: "Application server: ORDS and Jasper",
        body: "ORDS and Jasper reports are installed on a separate application server. ORDS is the path from the browser to the database server. Jasper prints documents from this same server and reads report data from the database.",
      },
      {
        title: "Database server: Oracle Database 26ai and APEX",
        body: "Oracle Database 26ai and Oracle APEX run on the database server. APEX runs inside the database and talks to the database directly.",
      },
      {
        title: "Oracle Forms server",
        body: "Oracle Forms runs on its own server. Users reach it from the browser, and the Forms server connects to Oracle Database 26ai.",
      },
    ],
    didTitle: "What AITHERON did",
    didIntro: "AITHERON designed the architecture and did the installation and configuration for a shipping agency group.",
    did: [
      "Designed four tiers: the browser, an application server, an Oracle Forms server, and a database server.",
      "Installed and configured Oracle Database 26ai and Oracle APEX on the database server.",
      "Installed and configured ORDS and Jasper reports on the application server.",
      "Installed and configured Oracle Forms on its own server.",
    ],
    deliversIntro: "By design, the new architecture delivers the following.",
    delivers: [
      "Components are separated into tiers: ORDS and Jasper on an application server, Oracle Forms on its own server, and Oracle Database 26ai with APEX on a database server.",
      "The database tier is a supported, current stack on Oracle Database 26ai, with APEX running in that database.",
      "Separating the old single-server installation reduces the licensing and security exposure of that setup.",
    ],
    bookHeading: "Planning an Oracle application platform?",
    bookText: "Book a call with AITHERON to talk through Oracle APEX, ORDS, and Oracle Database work.",
    diagram: {
      title: "How the platform fits together",
      description:
        "Four tiers. The browser connects to ORDS on the application server and to the Oracle Forms server. Both servers connect to the database server, where Oracle Database 26ai and Oracle APEX run. APEX talks to the database directly. Jasper, on the application server, reads report data from the database.",
      browserTitle: "Users / browser",
      browserBody: "People reach ORDS and the Oracle Forms server from a web browser.",
      toOrds: "Browser to ORDS",
      toForms: "Browser to Forms",
      appTitle: "Application server",
      appBody: "ORDS and Jasper reports run on this server.",
      appItems: ["ORDS", "Jasper reports, for printing"],
      formsTitle: "Oracle Forms server",
      formsBody: "Oracle Forms runs on its own server. Users open it from the browser.",
      appToDb: "Application server to the database",
      formsToDb: "Forms server to the database",
      dbTitle: "Database server",
      dbBody: "Oracle Database 26ai, with Oracle APEX running in the database.",
      dbItems: ["Oracle Database 26ai", "Oracle APEX, in the database"],
      jasperTitle: "Jasper reports",
      jasperBody: "Printing runs beside ORDS on the application server.",
      reportData: "Report data",
      jasperDbTitle: "Oracle Database 26ai",
      jasperDbBody: "Jasper reads report data from this database.",
      legend: "Solid arrow: connection in this installation",
    },
  },
  el: {
    lead: [
      "Η AITHERON σχεδίασε την αρχιτεκτονική και έκανε την εγκατάσταση και τη ρύθμιση μιας πλατφόρμας εφαρμογών Oracle για όμιλο ναυτιλιακών πρακτορείων.",
      "Το πρόγραμμα περιήγησης φτάνει στο ORDS και στο Jasper σε διακομιστή εφαρμογών, και στο Oracle Forms σε δικό του διακομιστή.",
      "Και οι δύο διακομιστές συνδέονται με τον διακομιστή βάσης, όπου εκτελούνται το Oracle Database 26ai και το Oracle APEX.",
      "Το APEX επικοινωνεί απευθείας με τη βάση.",
    ],
    challengeTitle: "Η πρόκληση",
    challenge:
      "Η αρχιτεκτονική ήταν παρωχημένη. Αυτό ήταν πρώτα πρόβλημα αδειών και ασφάλειας. Δεύτερον, κάθε συστατικό ήταν εγκατεστημένο μαζί σε έναν μόνο διακομιστή: Oracle APEX, Oracle Forms, Oracle Database, Jasper και ORDS.",
    architectureTitle: "Αρχιτεκτονική",
    architectureIntro:
      "Η εγκατάσταση έχει τέσσερα επίπεδα: το πρόγραμμα περιήγησης, έναν διακομιστή εφαρμογών για ORDS και Jasper, έναν διακομιστή Oracle Forms και έναν διακομιστή βάσης για Oracle Database 26ai με APEX.",
    tiers: [
      {
        title: "Χρήστες / πρόγραμμα περιήγησης",
        body: "Οι χρήστες χρησιμοποιούν πρόγραμμα περιήγησης. Από εκεί φτάνουν στο ORDS στον διακομιστή εφαρμογών και στο Oracle Forms στον δικό του διακομιστή.",
      },
      {
        title: "Διακομιστής εφαρμογών: ORDS και Jasper",
        body: "Το ORDS και οι αναφορές Jasper είναι εγκατεστημένα σε ξεχωριστό διακομιστή εφαρμογών. Το ORDS είναι η διαδρομή από το πρόγραμμα περιήγησης προς τον διακομιστή βάσης. Το Jasper εκτυπώνει έγγραφα από τον ίδιο διακομιστή και διαβάζει δεδομένα αναφορών από τη βάση.",
      },
      {
        title: "Διακομιστής βάσης: Oracle Database 26ai και APEX",
        body: "Το Oracle Database 26ai και το Oracle APEX εκτελούνται στον διακομιστή βάσης. Το APEX εκτελείται μέσα στη βάση και επικοινωνεί απευθείας με τη βάση.",
      },
      {
        title: "Διακομιστής Oracle Forms",
        body: "Το Oracle Forms εκτελείται σε δικό του διακομιστή. Οι χρήστες το προσεγγίζουν από το πρόγραμμα περιήγησης, και ο διακομιστής Forms συνδέεται με το Oracle Database 26ai.",
      },
    ],
    didTitle: "Τι έκανε η AITHERON",
    didIntro: "Η AITHERON σχεδίασε την αρχιτεκτονική και έκανε την εγκατάσταση και τη ρύθμιση για όμιλο ναυτιλιακών πρακτορείων.",
    did: [
      "Σχεδίασε τέσσερα επίπεδα: το πρόγραμμα περιήγησης, έναν διακομιστή εφαρμογών, έναν διακομιστή Oracle Forms και έναν διακομιστή βάσης.",
      "Εγκατέστησε και ρύθμισε το Oracle Database 26ai και το Oracle APEX στον διακομιστή βάσης.",
      "Εγκατέστησε και ρύθμισε το ORDS και τις αναφορές Jasper στον διακομιστή εφαρμογών.",
      "Εγκατέστησε και ρύθμισε το Oracle Forms σε δικό του διακομιστή.",
    ],
    deliversIntro: "Εκ σχεδιασμού, η νέα αρχιτεκτονική προσφέρει τα ακόλουθα.",
    delivers: [
      "Τα συστατικά χωρίζονται σε επίπεδα: ORDS και Jasper σε διακομιστή εφαρμογών, Oracle Forms σε δικό του διακομιστή, και Oracle Database 26ai με APEX σε διακομιστή βάσης.",
      "Το επίπεδο βάσης είναι υποστηριζόμενη, τρέχουσα στοίβα σε Oracle Database 26ai, με το APEX να εκτελείται σε αυτή τη βάση.",
      "Ο διαχωρισμός της παλιάς εγκατάστασης ενός διακομιστή μειώνει την έκθεση σε άδειες και ασφάλεια αυτής της διάταξης.",
    ],
    bookHeading: "Σχεδιάζετε πλατφόρμα εφαρμογών Oracle;",
    bookText: "Κλείστε κλήση με την AITHERON για να συζητήσετε εργασία σε Oracle APEX, ORDS και Oracle Database.",
    diagram: {
      title: "Πώς συνδέεται η πλατφόρμα",
      description:
        "Τέσσερα επίπεδα. Το πρόγραμμα περιήγησης συνδέεται με το ORDS στον διακομιστή εφαρμογών και με τον διακομιστή Oracle Forms. Και οι δύο διακομιστές συνδέονται με τον διακομιστή βάσης, όπου εκτελούνται το Oracle Database 26ai και το Oracle APEX. Το APEX επικοινωνεί απευθείας με τη βάση. Το Jasper, στον διακομιστή εφαρμογών, διαβάζει δεδομένα αναφορών από τη βάση.",
      browserTitle: "Χρήστες / πρόγραμμα περιήγησης",
      browserBody: "Οι χρήστες φτάνουν στο ORDS και στον διακομιστή Oracle Forms από πρόγραμμα περιήγησης.",
      toOrds: "Πρόγραμμα περιήγησης προς ORDS",
      toForms: "Πρόγραμμα περιήγησης προς Forms",
      appTitle: "Διακομιστής εφαρμογών",
      appBody: "Το ORDS και οι αναφορές Jasper εκτελούνται σε αυτόν τον διακομιστή.",
      appItems: ["ORDS", "Αναφορές Jasper, για εκτύπωση"],
      formsTitle: "Διακομιστής Oracle Forms",
      formsBody: "Το Oracle Forms εκτελείται σε δικό του διακομιστή. Οι χρήστες το ανοίγουν από το πρόγραμμα περιήγησης.",
      appToDb: "Διακομιστής εφαρμογών προς τη βάση",
      formsToDb: "Διακομιστής Forms προς τη βάση",
      dbTitle: "Διακομιστής βάσης",
      dbBody: "Oracle Database 26ai, με το Oracle APEX να εκτελείται στη βάση.",
      dbItems: ["Oracle Database 26ai", "Oracle APEX, στη βάση"],
      jasperTitle: "Αναφορές Jasper",
      jasperBody: "Η εκτύπωση εκτελείται δίπλα στο ORDS στον διακομιστή εφαρμογών.",
      reportData: "Δεδομένα αναφορών",
      jasperDbTitle: "Oracle Database 26ai",
      jasperDbBody: "Το Jasper διαβάζει δεδομένα αναφορών από αυτή τη βάση.",
      legend: "Συμπαγές βέλος: σύνδεση σε αυτή την εγκατάσταση",
    },
  },
};
