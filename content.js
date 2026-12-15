/* ==========================================================================
   Contenu du portfolio (FR / EN) — seule source de texte du site.
   Établi à partir du CV « stage SOC » et des rapports de stage / projet.
   Règles : rien d'inventé ; les projets d'équipe précisent le rôle personnel ;
   les cibles des audits 4DBC ne sont jamais nommées.

   Un texte bilingue s'écrit { fr: "…", en: "…" } ; une chaîne simple vaut
   pour les deux langues.
   ========================================================================== */
window.SITE = {

  /* ------------------------------------------------------------------------
     Libellés de l'interface (clés utilisées par data-i18n dans index.html)
     ------------------------------------------------------------------------ */
  ui: {
    fr: {
      "meta.title": "Regis Epiphane ZONGO — Analyste SOC / Blue Team en devenir",
      "skip": "Aller au contenu",
      "nav.profile": "Profil",
      "nav.cases": "Dossiers",
      "nav.journey": "Parcours",
      "nav.skills": "Compétences",
      "nav.certs": "Certifications",
      "nav.contact": "Contact",
      "nav.label": "Navigation principale",
      "nav.open": "Ouvrir le menu",
      "nav.close": "Fermer le menu",
      "cmdk.button": "Rechercher",
      "cmdk.aria": "Ouvrir la palette de commandes",
      "cmdk.placeholder": "Aller à une section, ouvrir un dossier, changer de thème…",
      "cmdk.empty": "Aucun résultat",
      "cmdk.hint": "↑ ↓ pour naviguer · Entrée pour ouvrir · Échap pour fermer",
      "cmdk.groupNav": "Sections",
      "cmdk.groupCases": "Dossiers",
      "cmdk.groupActions": "Actions",
      "summary.button": "En 30 s",
      "summary.aria": "Afficher le résumé en 30 secondes",
      "lang.toggle": "EN",
      "lang.aria": "Display the site in English",
      "theme.toDark": "Activer le thème sombre",
      "theme.toLight": "Activer le thème clair",
      "cv.short": "CV",
      "cv.download": "Télécharger mon CV",

      "hero.status": "EN ÉCOUTE · STAGE PFE 6 MOIS / PRÉ-EMBAUCHE · DÈS JANVIER 2027",
      "hero.first": "Nabonswendé Regis Epiphane",
      "hero.role": "Analyste SOC / Blue Team en devenir",
      "hero.lead": "J’ai durci un serveur Ubuntu jusqu’à ce que les attaques rejouées échouent, vérifié à la main chaque alerte de deux audits web pour écarter les faux positifs, et construit un agent qui repère chaque matin les vulnérabilités réellement exploitées.",
      "hero.ctaCases": "Ouvrir les dossiers",
      "hero.ctaSummary": "Mon profil en 30 s",
      "hero.photoAlt": "Portrait de Nabonswendé Regis Epiphane ZONGO",
      "console.title": "soc-console — file d’alertes",
      "console.live": "EN DIRECT",
      "console.aria": "File d’alertes : chaque alerte mène au dossier qui l’a traitée",
      "console.colTime": "HEURE",
      "console.colSev": "GRAV.",
      "console.colSrc": "SOURCE",
      "console.colEvent": "ÉVÉNEMENT → VERDICT",
      "console.analysing": "ANALYSE EN COURS…",
      "console.footer": "alertes qualifiées · 0 en attente · cliquez une alerte pour ouvrir son dossier",
      "kpis.aria": "Chiffres clés",

      "profile.eyebrow": "01 — Profil",
      "profile.title": "Remonter chaque alerte jusqu’à ce qui s’est vraiment passé.",
      "profile.p1": "Élève ingénieur en 5ᵉ année de cybersécurité à l’Université Internationale de Rabat, je cherche un stage de fin d’études (PFE) de 6 mois ou une pré-embauche d’analyste SOC / Blue Team, au Maroc ou à l’international : détecter les attaques, les analyser, limiter leur impact.",
      "profile.p2": "En stage, j’ai audité deux applications web en séparant les vraies failles des faux positifs, et diagnostiqué une PKI industrielle jusqu’au champ de données qui la mettait en défaut. En projet, j’ai durci des serveurs, lu leurs journaux et rejoué les attaques pour vérifier que les protections tenaient. Chaque dossier ci-dessous présente le contexte, mon rôle exact et les preuves.",
      "profile.principles": "Mes règles d’analyse",
      "profile.cardTitle": "Fiche analyste",
      "profile.next": "Voir ces règles appliquées dans les dossiers ↓",

      "cases.eyebrow": "02 — Dossiers",
      "cases.title": "Du signal au verdict.",
      "cases.intro": "Cinq dossiers principaux, rédigés comme des rapports d’investigation : contexte, mon rôle, déroulé, preuves, verdict et limites. Les tests ont été menés en laboratoire isolé ou dans un cadre d’engagement autorisé.",
      "cases.open": "Ouvrir le dossier",
      "cases.more": "Autres dossiers et dépôts",
      "cases.filterAria": "Filtrer les autres dossiers",
      "cases.github": "Code sur GitHub",
      "cases.read": "Lire le dossier",
      "cases.next": "Du laboratoire à l’entreprise : le parcours ↓",
      "filter.all": "Tout",
      "filter.offense": "Offensif",
      "filter.data": "Data & IA",
      "filter.dev": "Développement",

      "case.role": "Mon rôle",
      "case.context": "Contexte",
      "case.steps": "Déroulé",
      "case.evidence": "Preuves",
      "case.results": "Résultat",
      "case.limits": "Limites et suite",
      "case.lessons": "Ce que j’en retiens",
      "case.attack": "Techniques MITRE ATT&CK jouées en laboratoire",
      "case.tools": "Outils et normes",
      "case.links": "Liens",
      "shot.prev": "Capture précédente",
      "shot.next": "Capture suivante",
      "shot.close": "Fermer la capture",
      "case.private": "Dépôt non public — rapport disponible sur demande.",
      "case.close": "Fermer le dossier",
      "case.prev": "Dossier précédent",
      "case.next": "Dossier suivant",
      "case.status": "Verdict",

      "phase.attack": "Attaque",
      "phase.detect": "Détection",
      "phase.harden": "Durcissement",
      "phase.validate": "Validation",
      "phase.analyze": "Analyse",
      "phase.build": "Construction",
      "phase.diagnose": "Diagnostic",
      "phase.investigate": "Investigation",
      "phase.recon": "Reconnaissance",
      "phase.verify": "Vérification",
      "phase.qualify": "Qualification",
      "phase.report": "Rapport",

      "journey.eyebrow": "03 — Parcours",
      "journey.title": "Journal d’événements.",
      "journey.intro": "Quatre stages, du plus récent au plus ancien. Dépliez une entrée pour le détail.",
      "journey.case": "Ouvrir le dossier",
      "journey.next": "Les compétences que ces expériences ont fait travailler ↓",

      "skills.eyebrow": "04 — Compétences",
      "skills.title": "Ce que j’ai pratiqué, et où.",
      "skills.intro": "Chaque compétence est marquée selon le niveau de preuve : pratiquée en stage, pratiquée en projet, ou en cours d’apprentissage. Les codes renvoient aux dossiers.",
      "skills.pro": "Pratiquée en stage",
      "skills.project": "Pratiquée en projet",
      "skills.learning": "En formation / notions",
      "attack.title": "Couverture MITRE ATT&CK de mes laboratoires",
      "attack.intro": "Techniques jouées puis détectées ou bloquées dans mes labs, avec la trace qui les révèle.",
      "attack.seen": "Trace",
      "skills.next": "La formation qui soutient cette pratique ↓",

      "certs.eyebrow": "05 — Certifications & formation",
      "certs.title": "Signatures vérifiées.",
      "certs.intro": "Chaque badge renvoie à sa page de vérification publique.",
      "certs.verify": "Vérifier sur Credly",
      "certs.profile": "Voir tous mes badges sur Credly",
      "certs.attestation": "Attestation de suivi",
      "certs.learning": "En cours",
      "edu.title": "Formation",
      "lang.title": "Langues",

      "contact.eyebrow": "06 — Contact",
      "contact.title": "Ouvrir un ticket.",
      "contact.intro": "Vous recrutez un stagiaire PFE ou un profil en pré-embauche pour votre SOC ou votre équipe Blue Team à partir de janvier 2027, au Maroc ou à l’international ? Écrivez-moi.",
      "contact.ticket": "TICKET",
      "contact.priority": "Priorité",
      "contact.priorityValue": "Haute — recrutement",
      "contact.assignee": "Assigné à",
      "contact.name": "Votre nom",
      "contact.org": "Entreprise",
      "contact.subject": "Objet",
      "contact.subjectValue": "Stage PFE / pré-embauche SOC",
      "contact.message": "Message",
      "contact.submit": "Envoyer via ma messagerie",
      "contact.note": "Ce formulaire ouvre votre logiciel de messagerie ; aucune donnée n’est stockée.",
      "contact.copy": "Copier l’adresse e-mail",
      "contact.copied": "Adresse copiée ✓",
      "contact.copyFail": "Copie impossible — adresse : ",
      "contact.location": "Salé / Rabat, Maroc",

      "footer.ethics": "Tous les tests présentés ont été menés en laboratoire isolé ou dans un cadre d’engagement autorisé.",
      "footer.built": "Fait main · sans traceur · sans dépendance · FR / EN",
      "footer.source": "Code source ↗",
      "footer.top": "Retour en haut ↑",

      "summary.title": "En 30 secondes",
      "summary.seek": "Je cherche",
      "summary.seekValue": "Stage de fin d’études (PFE) de 6 mois ou pré-embauche — analyste SOC / Blue Team — dès janvier 2027 — au Maroc ou à l’international (basé à Salé / Rabat).",
      "summary.proofs": "Trois preuves",
      "summary.stages": "Stages",
      "summary.skills": "Compétences clés",
      "summary.certs": "Certifications",
      "summary.print": "Imprimer",
      "summary.email": "M’écrire",
      "summary.close": "Fermer le résumé",
      "noscript": "Le site fonctionne mieux avec JavaScript (dossiers, langue, thème). L’essentiel reste disponible dans le CV :"
    },

    en: {
      "meta.title": "Regis Epiphane ZONGO — Aspiring SOC / Blue Team Analyst",
      "skip": "Skip to content",
      "nav.profile": "Profile",
      "nav.cases": "Case files",
      "nav.journey": "Experience",
      "nav.skills": "Skills",
      "nav.certs": "Certifications",
      "nav.contact": "Contact",
      "nav.label": "Main navigation",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "cmdk.button": "Search",
      "cmdk.aria": "Open the command palette",
      "cmdk.placeholder": "Jump to a section, open a case file, switch theme…",
      "cmdk.empty": "No results",
      "cmdk.hint": "↑ ↓ to move · Enter to open · Esc to close",
      "cmdk.groupNav": "Sections",
      "cmdk.groupCases": "Case files",
      "cmdk.groupActions": "Actions",
      "summary.button": "30 s",
      "summary.aria": "Show the 30-second summary",
      "lang.toggle": "FR",
      "lang.aria": "Afficher le site en français",
      "theme.toDark": "Switch to dark theme",
      "theme.toLight": "Switch to light theme",
      "cv.short": "CV",
      "cv.download": "Download my CV",

      "hero.status": "LISTENING · 6-MONTH FINAL-YEAR INTERNSHIP / PRE-HIRE · FROM JANUARY 2027",
      "hero.first": "Nabonswendé Regis Epiphane",
      "hero.role": "Aspiring SOC / Blue Team Analyst",
      "hero.lead": "I hardened an Ubuntu server until replayed attacks failed, checked every alert of two web audits by hand to rule out false positives, and built an agent that flags, every morning, the vulnerabilities that are actually being exploited.",
      "hero.ctaCases": "Open the case files",
      "hero.ctaSummary": "My profile in 30 s",
      "hero.photoAlt": "Portrait of Nabonswendé Regis Epiphane ZONGO",
      "console.title": "soc-console — alert queue",
      "console.live": "LIVE",
      "console.aria": "Alert queue: each alert leads to the case file that handled it",
      "console.colTime": "TIME",
      "console.colSev": "SEV.",
      "console.colSrc": "SOURCE",
      "console.colEvent": "EVENT → VERDICT",
      "console.analysing": "ANALYSING…",
      "console.footer": "alerts triaged · 0 pending · click an alert to open its case file",
      "kpis.aria": "Key figures",

      "profile.eyebrow": "01 — Profile",
      "profile.title": "Trace every alert back to what really happened.",
      "profile.p1": "I am a fifth-year cybersecurity engineering student at the International University of Rabat, looking for a 6-month final-year internship (PFE) or a pre-hire position as a SOC / Blue Team analyst, in Morocco or abroad: detecting attacks, analysing them and limiting their impact.",
      "profile.p2": "During internships, I audited two web applications, separating real flaws from false positives, and diagnosed an industrial PKI down to the data field that made it fail. In projects, I hardened servers, read their logs and replayed the attacks to check that the protections held. Each case file below gives the context, my exact role and the evidence.",
      "profile.principles": "My rules of analysis",
      "profile.cardTitle": "Analyst sheet",
      "profile.next": "See these rules applied in the case files ↓",

      "cases.eyebrow": "02 — Case files",
      "cases.title": "From signal to verdict.",
      "cases.intro": "Five main case files, written like investigation reports: context, my role, timeline, evidence, verdict and limits. All tests were run in isolated labs or within an authorised engagement.",
      "cases.open": "Open the case file",
      "cases.more": "Other case files and repositories",
      "cases.filterAria": "Filter the other case files",
      "cases.github": "Code on GitHub",
      "cases.read": "Read the case file",
      "cases.next": "From the lab to the workplace: experience ↓",
      "filter.all": "All",
      "filter.offense": "Offensive",
      "filter.data": "Data & AI",
      "filter.dev": "Development",

      "case.role": "My role",
      "case.context": "Context",
      "case.steps": "Timeline",
      "case.evidence": "Evidence",
      "case.results": "Outcome",
      "case.limits": "Limits and next steps",
      "case.lessons": "What I take from it",
      "case.attack": "MITRE ATT&CK techniques played in the lab",
      "case.tools": "Tools and standards",
      "case.links": "Links",
      "shot.prev": "Previous screenshot",
      "shot.next": "Next screenshot",
      "shot.close": "Close screenshot",
      "case.private": "Repository not public — report available on request.",
      "case.close": "Close the case file",
      "case.prev": "Previous case file",
      "case.next": "Next case file",
      "case.status": "Verdict",

      "phase.attack": "Attack",
      "phase.detect": "Detection",
      "phase.harden": "Hardening",
      "phase.validate": "Validation",
      "phase.analyze": "Analysis",
      "phase.build": "Build",
      "phase.diagnose": "Diagnosis",
      "phase.investigate": "Investigation",
      "phase.recon": "Recon",
      "phase.verify": "Verification",
      "phase.qualify": "Triage",
      "phase.report": "Report",

      "journey.eyebrow": "03 — Experience",
      "journey.title": "Event log.",
      "journey.intro": "Four internships, most recent first. Expand an entry for details.",
      "journey.case": "Open the case file",
      "journey.next": "The skills these experiences put to work ↓",

      "skills.eyebrow": "04 — Skills",
      "skills.title": "What I have practised, and where.",
      "skills.intro": "Each skill is marked by level of evidence: practised during an internship, practised in a project, or currently being learned. The codes point to the case files.",
      "skills.pro": "Practised in an internship",
      "skills.project": "Practised in a project",
      "skills.learning": "Learning / basics",
      "attack.title": "MITRE ATT&CK coverage of my labs",
      "attack.intro": "Techniques played, then detected or blocked in my labs, with the trace that reveals them.",
      "attack.seen": "Trace",
      "skills.next": "The training behind this practice ↓",

      "certs.eyebrow": "05 — Certifications & education",
      "certs.title": "Verified signatures.",
      "certs.intro": "Each badge links to its public verification page.",
      "certs.verify": "Verify on Credly",
      "certs.profile": "See all my badges on Credly",
      "certs.attestation": "Certificate of completion",
      "certs.learning": "In progress",
      "edu.title": "Education",
      "lang.title": "Languages",

      "contact.eyebrow": "06 — Contact",
      "contact.title": "Open a ticket.",
      "contact.intro": "Hiring a final-year intern or a pre-hire profile for your SOC or Blue Team from January 2027, in Morocco or abroad? Write to me.",
      "contact.ticket": "TICKET",
      "contact.priority": "Priority",
      "contact.priorityValue": "High — hiring",
      "contact.assignee": "Assignee",
      "contact.name": "Your name",
      "contact.org": "Company",
      "contact.subject": "Subject",
      "contact.subjectValue": "Final-year internship / pre-hire — SOC",
      "contact.message": "Message",
      "contact.submit": "Send with my mail app",
      "contact.note": "This form opens your mail app; no data is stored.",
      "contact.copy": "Copy e-mail address",
      "contact.copied": "Address copied ✓",
      "contact.copyFail": "Copy failed — address: ",
      "contact.location": "Salé / Rabat, Morocco",

      "footer.ethics": "All tests shown were run in isolated labs or within an authorised engagement.",
      "footer.built": "Hand-made · no trackers · no dependencies · FR / EN",
      "footer.source": "Source code ↗",
      "footer.top": "Back to top ↑",

      "summary.title": "In 30 seconds",
      "summary.seek": "Looking for",
      "summary.seekValue": "6-month final-year internship (PFE) or pre-hire — SOC / Blue Team analyst — from January 2027 — in Morocco or abroad (based in Salé / Rabat).",
      "summary.proofs": "Three proofs",
      "summary.stages": "Internships",
      "summary.skills": "Key skills",
      "summary.certs": "Certifications",
      "summary.print": "Print",
      "summary.email": "E-mail me",
      "summary.close": "Close the summary",
      "noscript": "The site works best with JavaScript (case files, language, theme). The essentials are in the CV:"
    }
  },

  /* ------------------------------------------------------------------------
     Coordonnées
     ------------------------------------------------------------------------ */
  contact: {
    email: "epiphanezongo23@gmail.com",
    github: "https://github.com/Renzo0023",
    githubLabel: "github.com/Renzo0023",
    linkedin: "https://www.linkedin.com/in/nabonswend%C3%A9-regis-epiphane-zongo",
    linkedinLabel: "in/nabonswendé-regis-epiphane-zongo",
    cv: { fr: "assets/CV_Nabonswende_Regis_Epiphane_ZONGO_fr.pdf", en: "assets/CV_Nabonswende_Regis_Epiphane_ZONGO_en.pdf" },
    credly: "https://www.credly.com/users/nabonswende-regis-epiphane-zongo/badges/credly",
    source: "https://github.com/Renzo0023/mon-portfolio"
  },

  /* ------------------------------------------------------------------------
     File d'alertes du hero : chaque alerte est tirée d'un dossier réel
     sev : crit | high | med | low · state : contained | fp | blocked | confirmed | prioritized
     ------------------------------------------------------------------------ */
  alerts: [
    { time: "07:30:00", sev: "crit", src: "CISA KEV", case: "cyberpulse", state: "prioritized",
      event: { fr: "CVE ajoutée au catalogue des failles activement exploitées", en: "CVE added to the Known Exploited Vulnerabilities catalogue" },
      verdict: { fr: "PRIORISÉ — exploitation prouvée, niveau plancher relevé", en: "PRIORITISED — proven exploitation, severity floor raised" } },
    { time: "09:14:02", sev: "high", src: "auth.log", case: "enterprise-os", state: "contained",
      event: { fr: "Rafale d’échecs SSH depuis 192.168.100.128 (user1, user2)", en: "Burst of SSH failures from 192.168.100.128 (user1, user2)" },
      verdict: { fr: "CONTENU — Fail2Ban : 3 échecs → bannissement 10 min", en: "CONTAINED — Fail2Ban: 3 failures → 10-min ban" } },
    { time: "09:31:47", sev: "med", src: "OWASP ZAP", case: "web-audit", state: "fp",
      event: { fr: "Injection de script signalée sur de nombreuses URL", en: "Script injection flagged on many URLs" },
      verdict: { fr: "FAUX POSITIF — écarté après vérification manuelle", en: "FALSE POSITIVE — ruled out after manual checks" } },
    { time: "10:02:19", sev: "high", src: "Security 4672", case: "enterprise-os", state: "confirmed",
      event: { fr: "Privilèges spéciaux attribués au compte « RealAdmin »", en: "Special privileges assigned to account “RealAdmin”" },
      verdict: { fr: "CONFIRMÉ — chaîne 4625 → 4624 → 4776 → 4672 → 4720", en: "CONFIRMED — 4625 → 4624 → 4776 → 4672 → 4720 chain" } },
    { time: "10:40:55", sev: "crit", src: "mysql.audit", case: "securepayroll", state: "blocked",
      event: { fr: "dba_ops tente d’effacer la piste d’audit", en: "dba_ops tries to wipe the audit trail" },
      verdict: { fr: "BLOQUÉ — ERROR 1644 : AUDIT_APPEND_ONLY", en: "BLOCKED — ERROR 1644: AUDIT_APPEND_ONLY" } },
    { time: "11:05:33", sev: "med", src: "GDS · OPC UA", case: "pki-gds", state: "confirmed",
      event: { fr: "CloseAndUpdate renvoie « Good »… TrustList inchangée", en: "CloseAndUpdate returns “Good”… TrustList unchanged" },
      verdict: { fr: "DÉFAUT CONFIRMÉ — SpecifiedLists = 0", en: "DEFECT CONFIRMED — SpecifiedLists = 0" } }
  ],

  sevLabels: {
    crit: { fr: "CRIT", en: "CRIT" },
    high: { fr: "ÉLEVÉ", en: "HIGH" },
    med: { fr: "MOYEN", en: "MED" },
    low: { fr: "FAIBLE", en: "LOW" },
    info: { fr: "INFO", en: "INFO" }
  },

  kpis: [
    { value: "4", label: { fr: "stages en entreprise et en recherche (2025–2026)", en: "internships in industry and research (2025–2026)" } },
    { value: "38", label: { fr: "constats d’audit web qualifiés, faux positifs écartés", en: "web audit findings triaged, false positives ruled out" } },
    { value: "553", label: { fr: "échecs d’authentification (Event ID 4625) corrélés en lab", en: "failed logons (Event ID 4625) correlated in the lab" } },
    { value: "138", label: { fr: "tests automatisés sur mon agent de veille CVE", en: "automated tests on my CVE watch agent" } }
  ],

  /* Défilé de journaux sous le hero (décoratif, masqué aux lecteurs d'écran) */
  ticker: [
    "4625 · An account failed to log on",
    "sshd · Failed password for user2 from 192.168.100.128",
    "fail2ban · Ban 192.168.100.128",
    "4672 · Special privileges assigned to new logon",
    "ZAP · alert → manual check → false positive",
    "ERROR 1644 (45000): AUDIT_APPEND_ONLY",
    "CISA KEV · known exploited → priority floor",
    "TrustListDataType · SpecifiedLists = 0",
    "4720 · A user account was created",
    "arp -a · gateway entry: static"
  ],

  /* ------------------------------------------------------------------------
     Profil
     ------------------------------------------------------------------------ */
  principles: [
    { text: { fr: "Un statut « Good » ne prouve rien : je vérifie l’état final.", en: "A “Good” status proves nothing: I check the final state." },
      src: { fr: "PKI industrielle · DATAPROTECT", en: "Industrial PKI · DATAPROTECT" }, case: "pki-gds" },
    { text: { fr: "Une alerte n’est pas un constat tant qu’elle n’a pas été vérifiée à la main.", en: "An alert is not a finding until it has been checked by hand." },
      src: { fr: "Audit web · 4DBC × IFGICT", en: "Web audit · 4DBC × IFGICT" }, case: "web-audit" },
    { text: { fr: "Une protection n’existe que si l’attaque rejouée échoue.", en: "A defence only exists once the replayed attack fails." },
      src: { fr: "Lab AD / Linux · SecurePayroll", en: "AD / Linux lab · SecurePayroll" }, case: "enterprise-os" },
    { text: { fr: "Ce que je n’ai pas pu tester, je l’écris « non testé ».", en: "What I could not test, I label “not tested”." },
      src: { fr: "CyberPulse AI", en: "CyberPulse AI" }, case: "cyberpulse" }
  ],

  facts: [
    { k: { fr: "Poste visé", en: "Target role" }, v: { fr: "Analyste SOC / Blue Team", en: "SOC / Blue Team analyst" } },
    { k: { fr: "Contrat", en: "Contract" }, v: { fr: "Stage PFE de 6 mois ou pré-embauche", en: "6-month final-year internship or pre-hire" } },
    { k: { fr: "Disponible", en: "Available" }, v: { fr: "Dès janvier 2027", en: "From January 2027" } },
    { k: { fr: "Formation", en: "Education" }, v: { fr: "Cycle ingénieur cybersécurité, 5ᵉ année — UIR", en: "Cybersecurity engineering, 5th year — UIR" } },
    { k: { fr: "Basé à", en: "Based in" }, v: { fr: "Salé / Rabat, Maroc", en: "Salé / Rabat, Morocco" } },
    { k: { fr: "Mobilité", en: "Mobility" }, v: { fr: "Maroc et international", en: "Morocco and abroad" } },
    { k: { fr: "Langues", en: "Languages" }, v: { fr: "Français courant · anglais intermédiaire (technique)", en: "French (fluent) · English (intermediate, technical)" } },
    { k: { fr: "En cours", en: "Learning" }, v: { fr: "Splunk", en: "Splunk" } },
    { k: { fr: "Hors écran", en: "Off-screen" }, v: { fr: "Intelligence artificielle, piano", en: "Artificial intelligence, piano" } }
  ],

  /* ------------------------------------------------------------------------
     Dossiers
     domain : defense | offense | data | dev
     phases : attack | detect | harden | validate | analyze | build | diagnose
              | investigate | recon | verify | qualify | report
     Preuves (evidence) : { type: "table" | "code" | "bars", … }
     Cellule de tableau à statut : { v: texte, s: "ok" | "partial" | "fail" | "untested" }
     ------------------------------------------------------------------------ */
  cases: [

    /* ===== CASE-01 — Lab Active Directory / Ubuntu ===== */
    {
      id: "enterprise-os", code: "CASE-01", featured: true, domain: "defense",
      period: "2026",
      kind: { fr: "Projet d’équipe · 5 étudiants · Sécurité des systèmes d’exploitation (UIR)", en: "Team project · 5 students · Operating system security (UIR)" },
      title: { fr: "Lab Active Directory + Ubuntu : attaquer, détecter, durcir, re-tester", en: "Active Directory + Ubuntu lab: attack, detect, harden, re-test" },
      summary: { fr: "Un domaine Windows Server 2022 et un serveur Ubuntu volontairement faibles, compromis depuis Kali, puis analysés à partir de leurs journaux, durcis et attaqués de nouveau pour prouver l’efficacité des mesures.", en: "A deliberately weak Windows Server 2022 domain and Ubuntu server, compromised from Kali, then analysed from their logs, hardened and attacked again to prove the measures work." },
      metric: { value: "553", label: { fr: "échecs 4625 corrélés jusqu’à la compromission", en: "4625 failures correlated up to the compromise" } },
      status: { fr: "Validé — attaques rejouées en échec", en: "Validated — replayed attacks fail" },
      role: { fr: "Administrateur Linux de l’équipe : installation et configuration du serveur Ubuntu, puis durcissement (SSH par clé, politique de mots de passe PAM, Fail2Ban, permissions) et analyse de ses journaux. L’équipe a ensuite rejoué les attaques pour valider les protections.", en: "The team’s Linux administrator: I installed and configured the Ubuntu server, then hardened it (key-only SSH, PAM password policy, Fail2Ban, permissions) and analysed its logs. The team then replayed the attacks to validate the protections." },
      context: { fr: "Réseau virtuel isolé 192.168.100.0/24 : contrôleur de domaine SRV-DC01 (Active Directory, DNS, Kerberos, SMB) pour le domaine defense.corp, serveur applicatif SRV-LNX01 (SSH) et poste attaquant Kali. Les deux systèmes partent d’une configuration volontairement permissive : mots de passe courts, authentification SSH par mot de passe, partages trop ouverts.", en: "Isolated virtual network 192.168.100.0/24: domain controller SRV-DC01 (Active Directory, DNS, Kerberos, SMB) for the defense.corp domain, application server SRV-LNX01 (SSH) and a Kali attacker. Both systems start from a deliberately permissive setup: short passwords, password-based SSH, over-shared folders." },
      steps: [
        { phase: "attack", title: { fr: "Compromission en chaîne", en: "Chained compromise" },
          text: { fr: "Windows : énumération Kerberos et SMB, brute force Hydra, accès à un partage et récupération d’un fichier sensible, exécution de code via SMB, compte « RealAdmin » ajouté aux Domain Admins. Linux : brute force SSH avec une liste d’utilisateurs construite par OSINT, fichier de motifs de mots de passe trouvé dans un partage, élévation vers admin26, compte « tester » ajouté à sudo.", en: "Windows: Kerberos and SMB enumeration, Hydra brute force, access to a share and theft of a sensitive file, code execution over SMB, “RealAdmin” account added to Domain Admins. Linux: SSH brute force with an OSINT-built user list, a password-pattern file found in a share, escalation to admin26, “tester” account added to sudo." } },
        { phase: "detect", title: { fr: "Lecture des journaux", en: "Reading the logs" },
          text: { fr: "553 événements 4625 (Logon Type 3) venant tous de 192.168.100.128, puis 4624 → 4776 → 4672 → 4720 : tout le cycle de l’attaque est dans le journal Sécurité. Côté Linux, auth.log montre la rafale de « Failed password », l’« Accepted password » de user2, puis sudo refusé, su échoué, su réussi vers admin26.", en: "553 Event ID 4625 entries (Logon Type 3), all from 192.168.100.128, then 4624 → 4776 → 4672 → 4720: the whole attack lifecycle sits in the Security log. On Linux, auth.log shows the burst of “Failed password”, user2’s “Accepted password”, then a denied sudo, a failed su and a successful su to admin26." } },
        { phase: "harden", title: { fr: "Durcissement", en: "Hardening" },
          text: { fr: "Linux (ma partie) : SSH par clé publique uniquement, root interdit, utilisateurs autorisés listés ; PAM minlen=10 avec majuscule, minuscule et chiffre ; Fail2Ban 3 échecs → 10 min de bannissement ; comptes illégitimes supprimés, /etc/shadow en 600, partage sécurisé. Windows : complexité et verrouillage renforcés, SMB anonyme désactivé, Domain Admins nettoyé.", en: "Linux (my part): public-key-only SSH, root login off, explicit allowed users; PAM minlen=10 with upper case, lower case and digit; Fail2Ban 3 failures → 10-min ban; rogue accounts removed, /etc/shadow at 600, share locked down. Windows: stronger complexity and lockout, anonymous SMB disabled, Domain Admins cleaned up." } },
        { phase: "validate", title: { fr: "Re-test", en: "Re-test" },
          text: { fr: "Les mêmes attaques sont rejouées : le brute force SSH est banni par Fail2Ban et l’authentification par mot de passe n’est plus acceptée.", en: "The same attacks are replayed: the SSH brute force is banned by Fail2Ban and password authentication is no longer accepted." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Captures du laboratoire", en: "Lab screenshots" },
          items: [
            { src: "ad-lab-architecture", cap: { fr: "Architecture du lab : contrôleur de domaine Windows Server 2022, serveur Ubuntu et attaquant Kali sur 192.168.100.0/24", en: "Lab architecture: Windows Server 2022 domain controller, Ubuntu server and Kali attacker on 192.168.100.0/24" } },
            { src: "ad-lab-4625", cap: { fr: "Observateur d’événements filtré : 553 événements, une rafale de 4625 à la seconde près", en: "Filtered Event Viewer: 553 events, a burst of 4625 failures seconds apart" } },
            { src: "ad-lab-4672", cap: { fr: "Event 4672 : privilèges spéciaux (SeDebugPrivilege, SeBackupPrivilege…) attribués à « RealAdmin »", en: "Event 4672: special privileges (SeDebugPrivilege, SeBackupPrivilege…) assigned to “RealAdmin”" } },
            { src: "ad-lab-retest-hydra", cap: { fr: "Re-test après durcissement : Hydra contre SSH, connexions coupées, 0 mot de passe valide", en: "Re-test after hardening: Hydra against SSH, connections cut, 0 valid password" } }
          ] },
        { type: "table", caption: { fr: "Chaîne d’événements Windows reconstituée", en: "Reconstructed Windows event chain" },
          head: [{ fr: "Event ID", en: "Event ID" }, { fr: "Signification", en: "Meaning" }, { fr: "Ce qu’il révèle", en: "What it reveals" }],
          rows: [
            ["4625", { fr: "Échec d’ouverture de session", en: "Failed logon" }, { fr: "553 échecs, Logon Type 3, même IP source : brute force", en: "553 failures, Logon Type 3, same source IP: brute force" }],
            ["4624", { fr: "Ouverture de session réussie", en: "Successful logon" }, { fr: "Succès juste après la rafale : le brute force a abouti", en: "Success right after the burst: the brute force worked" }],
            ["4776", { fr: "Validation NTLM", en: "NTLM validation" }, { fr: "Authentification NTLM : attaque passée par SMB (445)", en: "NTLM authentication: attack went through SMB (445)" }],
            ["4672", { fr: "Privilèges spéciaux", en: "Special privileges" }, { fr: "SeDebugPrivilege, SeBackupPrivilege pour « RealAdmin »", en: "SeDebugPrivilege, SeBackupPrivilege for “RealAdmin”" }],
            ["4720", { fr: "Compte créé", en: "Account created" }, { fr: "« RealAdmin » créé puis ajouté aux Domain Admins : persistance", en: "“RealAdmin” created then added to Domain Admins: persistence" }]
          ] },
        { type: "code", caption: { fr: "Séquence reconstituée à partir de /var/log/auth.log (événements résumés)", en: "Sequence reconstructed from /var/log/auth.log (summarised events)" },
          text: "sshd     Failed password … user1, user2   ← rafale, même IP source\nsshd     Accepted password for user2      ← point d’entrée\nsudo     refusé pour user2\nsu       échec, puis succès vers admin26  ← élévation\nadmin26  accès à /etc/shadow\nuseradd  « tester » créé, ajouté à sudo   ← persistance" },
        { type: "table", caption: { fr: "Serveur Ubuntu : avant / après mon durcissement", en: "Ubuntu server: before / after my hardening" },
          head: [{ fr: "Zone", en: "Area" }, { fr: "Avant", en: "Before" }, { fr: "Après", en: "After" }],
          rows: [
            ["SSH", { fr: "Mot de passe accepté, tous les utilisateurs", en: "Passwords accepted, all users allowed" }, { fr: "Clé publique uniquement, root interdit, utilisateurs listés", en: "Public key only, root denied, explicit users" }],
            ["PAM", { fr: "minlen=6, pam_pwquality mal configuré", en: "minlen=6, pam_pwquality misconfigured" }, { fr: "minlen=10, majuscule + minuscule + chiffre", en: "minlen=10, upper + lower case + digit" }],
            ["Brute force", { fr: "Aucun blocage d’IP", en: "No IP blocking" }, { fr: "Fail2Ban : 3 échecs → 10 min de bannissement", en: "Fail2Ban: 3 failures → 10-min ban" }],
            [{ fr: "Comptes et fichiers", en: "Accounts and files" }, { fr: "Motifs de mots de passe partagés, « tester » dans sudo", en: "Shared password patterns, “tester” in sudo" }, { fr: "Comptes supprimés, /etc/shadow en 600, /shared verrouillé, journaux en ajout seul", en: "Accounts removed, /etc/shadow at 600, /shared locked, append-only logs" }]
          ] }
      ],
      results: [
        { fr: "Attaques rejouées après durcissement : brute force SSH bloqué, authentification par mot de passe refusée.", en: "Attacks replayed after hardening: SSH brute force blocked, password authentication refused." },
        { fr: "Comparaison Windows / Linux : journaux structurés par Event ID d’un côté, texte à analyser de l’autre.", en: "Windows / Linux comparison: logs structured by Event ID on one side, free text to parse on the other." }
      ],
      limits: [
        { fr: "Aucune alerte en temps réel dans le lab : 553 échecs sont passés inaperçus jusqu’à l’analyse manuelle. Suite logique : centraliser les journaux dans un SIEM.", en: "No real-time alerting in the lab: 553 failures went unnoticed until manual analysis. Logical next step: centralise the logs in a SIEM." }
      ],
      lessons: { fr: "Aucun système n’est sûr par défaut : les compromissions venaient de configurations faibles, pas de failles exotiques. Et les journaux racontaient toute l’histoire — encore fallait-il les lire.", en: "No system is secure by default: the compromises came from weak configurations, not exotic flaws. And the logs told the whole story — as long as someone read them." },
      attack: ["T1046", "T1087", "T1135", "T1110.001", "T1552.001", "T1078", "T1039", "T1021.002", "T1136", "T1098"],
      tools: ["Windows Server 2022", "Active Directory", "Ubuntu 22.04", "Kali Linux", "Nmap", "Hydra", "Event Viewer", "auth.log / rsyslog", "Fail2Ban", "PAM", "OpenSSH"],
      links: [],
      noRepo: { fr: "Pas de dépôt : tout a été réalisé sur des machines virtuelles. Rapport disponible sur demande.", en: "No repository: everything was done on virtual machines. Report available on request." }
    },

    /* ===== CASE-02 — Audit web 4DBC × IFGICT ===== */
    {
      id: "web-audit", code: "CASE-02", featured: true, domain: "offense",
      period: "10/08 – 10/09/2026",
      kind: { fr: "Stage · 4D Business Consulting (4DBC) × IFGICT · Rabat", en: "Internship · 4D Business Consulting (4DBC) × IFGICT · Rabat" },
      title: { fr: "Deux tests d’intrusion web en boîte noire : 38 constats, aucune supposition", en: "Two black-box web penetration tests: 38 findings, no guesswork" },
      summary: { fr: "Deux applications web publiques testées sans code ni compte, selon l’OWASP Testing Guide. Chaque alerte de scanner a été vérifiée à la main avant de devenir — ou non — un constat.", en: "Two public web applications tested without source code or accounts, following the OWASP Testing Guide. Every scanner alert was checked by hand before becoming — or not — a finding." },
      metric: { value: "38", label: { fr: "constats qualifiés sur deux missions", en: "findings triaged across two engagements" } },
      status: { fr: "2 rapports techniques remis", en: "2 technical reports delivered" },
      role: { fr: "J’ai mené les deux missions de la reconnaissance au rapport : analyse automatisée, vérification manuelle, recherche de vulnérabilités connues, qualification de chaque constat et rédaction des deux rapports remis à mon encadrant.", en: "I ran both engagements from reconnaissance to report: automated scanning, manual verification, known-vulnerability research, triage of every finding and writing of the two reports delivered to my supervisor." },
      context: { fr: "Deux applications publiques bâties sur un CMS répandu, derrière un CDN. Cadre d’engagement strict : ni déni de service, ni brute force, ni ingénierie sociale ; toute validation limitée à une preuve de concept à impact minimal. Les organisations concernées ne sont pas nommées ici.", en: "Two public applications built on a widespread CMS, behind a CDN. Strict rules of engagement: no denial of service, no brute force, no social engineering; any validation limited to a minimal-impact proof of concept. The organisations involved are not named here." },
      steps: [
        { phase: "recon", title: { fr: "Reconnaissance", en: "Reconnaissance" },
          text: { fr: "Inventaire de la pile technique et de la surface exposée : thèmes, extensions et bibliothèques JavaScript, avec leurs versions.", en: "Inventory of the tech stack and exposed surface: themes, plugins and JavaScript libraries, with their versions." } },
        { phase: "analyze", title: { fr: "Analyse automatisée", en: "Automated scanning" },
          text: { fr: "OWASP ZAP produit des alertes, regroupées par mécanisme commun pour éviter de fragmenter artificiellement les constats.", en: "OWASP ZAP produces alerts, grouped by shared mechanism to avoid artificially splitting findings." } },
        { phase: "verify", title: { fr: "Vérification manuelle", en: "Manual verification" },
          text: { fr: "Burp Suite, curl et lecture du code servi au navigateur pour confirmer, nuancer ou réfuter chaque alerte. Plusieurs constats ont été reclassés après lecture du code réel.", en: "Burp Suite, curl and reading the code served to the browser to confirm, nuance or refute each alert. Several findings were reclassified after reading the actual code." } },
        { phase: "recon", title: { fr: "Vulnérabilités connues", en: "Known vulnerabilities" },
          text: { fr: "Versions des composants confrontées à NVD, WPScan et Patchstack ; la version exacte est confirmée par plusieurs fichiers publics avant toute conclusion.", en: "Component versions matched against NVD, WPScan and Patchstack; the exact version is confirmed through several public files before any conclusion." } },
        { phase: "qualify", title: { fr: "Qualification", en: "Triage" },
          text: { fr: "Cinq statuts : vulnérabilité confirmée, composant vulnérable, observation de sécurité, à valider, faux positif. Ce qui n’est pas prouvé n’est jamais présenté comme acquis.", en: "Five statuses: confirmed vulnerability, vulnerable component, security observation, to be validated, false positive. What is not proven is never presented as established." } },
        { phase: "report", title: { fr: "Rapport", en: "Report" },
          text: { fr: "Une fiche par constat, par gravité décroissante : preuves, impact, conditions d’exploitation, correction recommandée.", en: "One sheet per finding, by decreasing severity: evidence, impact, exploitation conditions, recommended fix." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Graphique du rapport de stage (cibles anonymisées)", en: "Chart from the internship report (targets anonymised)" },
          items: [
            { src: "audit-categories", cap: { fr: "Constats par catégorie de faiblesse et par mission, faux positifs compris", en: "Findings by weakness category and by engagement, false positives included" } }
          ] },
        { type: "bars", caption: { fr: "Répartition des constats par gravité", en: "Findings by severity" },
          series: [{ fr: "Mission A (22)", en: "Engagement A (22)" }, { fr: "Mission B (16)", en: "Engagement B (16)" }],
          rows: [
            { label: { fr: "Moyen-élevé", en: "Medium-high" }, sev: "high", values: [1, 0] },
            { label: { fr: "Moyen", en: "Medium" }, sev: "med", values: [5, 3] },
            { label: { fr: "Faible", en: "Low" }, sev: "low", values: [11, 4] },
            { label: { fr: "Informatif", en: "Informational" }, sev: "info", values: [5, 9] }
          ] },
        { type: "table", caption: { fr: "Deux faux positifs, deux façons de les réfuter", en: "Two false positives, two ways to refute them" },
          head: [{ fr: "Alerte de l’outil", en: "Tool alert" }, { fr: "Vérification", en: "Check" }, { fr: "Verdict", en: "Verdict" }],
          rows: [
            [{ fr: "De nombreuses URL signalées vulnérables à l’injection de script côté client", en: "Many URLs flagged as vulnerable to client-side script injection" }, { fr: "Encodage des réponses côté serveur et absence de point d’injection exploitable côté client", en: "Server-side response encoding and no exploitable client-side injection point" }, { v: { fr: "Faux positif", en: "False positive" }, s: "ok" }],
            [{ fr: "Alerte sur plusieurs sous-domaines", en: "Alert on several subdomains" }, { fr: "Test de reproductibilité depuis des réseaux distincts : interférence locale au poste de test", en: "Reproducibility test from separate networks: interference local to the test machine" }, { v: { fr: "Faux positif", en: "False positive" }, s: "ok" }]
          ] },
        { type: "table", caption: { fr: "Le constat le plus grave, qualifié sans l’exagérer", en: "The most severe finding, triaged without overstating it" },
          head: [{ fr: "Élément", en: "Item" }, { fr: "Constat", en: "Finding" }],
          rows: [
            [{ fr: "Observation", en: "Observation" }, { fr: "Composant tiers associé à deux vulnérabilités publiques, dont une potentiellement critique", en: "Third-party component tied to two public vulnerabilities, one potentially critical" }],
            [{ fr: "Preuve", en: "Evidence" }, { fr: "Version exacte confirmée par plusieurs fichiers publics", en: "Exact version confirmed through several public files" }],
            [{ fr: "Limite", en: "Limit" }, { fr: "Exploitation conditionnée à un compte authentifié, non obtenu dans le cadre autorisé", en: "Exploitation requires an authenticated account, not obtained within the authorised scope" }],
            [{ fr: "Statut", en: "Status" }, { v: { fr: "Composant vulnérable — exploitabilité à valider", en: "Vulnerable component — exploitability to be validated" }, s: "partial" }]
          ] }
      ],
      results: [
        { fr: "38 constats documentés (22 + 16), dominés par l’exposition d’informations et les erreurs de configuration (11 chacun).", en: "38 findings documented (22 + 16), dominated by information exposure and configuration errors (11 each)." },
        { fr: "Deux rapports techniques exploitables par les équipes clientes, avec corrections priorisées.", en: "Two technical reports the client teams can act on, with prioritised fixes." }
      ],
      limits: [
        { fr: "Sans compte utilisateur, les contrôles d’accès internes des fonctions authentifiées n’ont pas pu être vérifiés.", en: "Without a user account, internal access controls of authenticated features could not be verified." }
      ],
      lessons: { fr: "Un scanner produit des hypothèses, pas des constats. Les faux positifs ont pris une part importante du temps d’investigation : c’est exactement le travail de tri d’un analyste SOC.", en: "A scanner produces hypotheses, not findings. False positives took a significant share of investigation time: exactly the triage work of a SOC analyst." },
      attack: [],
      tools: ["OWASP Testing Guide", "OWASP Top 10:2025", "OWASP ZAP", "Burp Suite", "curl", "NVD", "WPScan", "Patchstack", "Kali Linux"],
      links: []
    },

    /* ===== CASE-03 — SecurePayroll ===== */
    {
      id: "securepayroll", code: "CASE-03", featured: true, domain: "defense",
      period: "2026",
      kind: { fr: "Projet d’équipe · 5 étudiants · Sécurité des bases de données (UIR)", en: "Team project · 5 students · Database security (UIR)" },
      title: { fr: "SecurePayroll : une base de paie qui se défend… et se laisse investiguer", en: "SecurePayroll: a payroll database that defends itself — and can be investigated" },
      summary: { fr: "Dix phases, de l’analyse de menaces STRIDE à l’investigation d’un incident simulé à partir des journaux d’audit. Chaque mesure est prouvée par des tests automatisés rejouables.", en: "Ten phases, from STRIDE threat analysis to investigating a simulated incident from the audit logs. Every measure is proven by replayable automated tests." },
      metric: { value: "34 → 0", label: { fr: "privilèges directs du compte de service", en: "direct privileges on the service account" } },
      status: { fr: "9 / 9 questions du cahier des charges validées", en: "9 / 9 brief questions validated" },
      role: { fr: "J’ai participé à l’implémentation et aux tests d’injection SQL — j’exécutais les payloads qui ont révélé les failles à corriger — et j’ai mené le durcissement : bilan avant / après sur onze zones (comptes, privilèges, réseau, sauvegardes).", en: "I took part in implementing and running the SQL injection tests — I executed the payloads that revealed the flaws to fix — and I led the hardening: before / after review across eleven areas (accounts, privileges, network, backups)." },
      context: { fr: "Application de paie (MySQL 8.4, PHP) à six rôles — employé, RH, finance, paie, admin, auditeur — qui manipule RIB, numéros d’identité et salaires. Objectif : appliquer le moindre privilège dans la base elle-même, puis prouver chaque mesure.", en: "Payroll application (MySQL 8.4, PHP) with six roles — employee, HR, finance, payroll, admin, auditor — handling bank details, national IDs and salaries. Goal: enforce least privilege in the database itself, then prove every measure." },
      steps: [
        { phase: "analyze", title: { fr: "Analyse de risques", en: "Risk analysis" },
          text: { fr: "40 actifs critiques, 24 menaces STRIDE (5 élevées, 16 moyennes, 3 faibles). Notre propre première version avait des faiblesses : chaque phase suivante en corrige une.", en: "40 critical assets, 24 STRIDE threats (5 high, 16 medium, 3 low). Our own first version had weaknesses: each later phase fixes one." } },
        { phase: "harden", title: { fr: "Moindre privilège appliqué par MySQL", en: "Least privilege enforced by MySQL" },
          text: { fr: "Le compte de service passe de 34 privilèges directs à 0 : chaque requête s’exécute avec les seuls rôles de l’utilisateur connecté, et les écritures passent uniquement par des procédures stockées.", en: "The service account goes from 34 direct privileges to 0: every request runs with the logged-in user’s roles only, and writes go through stored procedures only." } },
        { phase: "attack", title: { fr: "Campagne d’injection SQL", en: "SQL injection campaign" },
          text: { fr: "Depuis le compte le moins privilégié (employé), dans un labo confiné : contre la version vulnérable, 6 empreintes de mots de passe et tous les salaires fuitent.", en: "From the least-privileged account (employee), in a contained lab: against the vulnerable version, 6 password hashes and every salary leak." } },
        { phase: "validate", title: { fr: "Correction, contrôle par contrôle", en: "Fix, one control at a time" },
          text: { fr: "Requête préparée + validation + erreurs génériques : HTTP 422 pour chaque payload, usage normal inchangé. Masquer les erreurs ou restreindre les privilèges limite l’attaque ; seules la préparation et la validation l’arrêtent.", en: "Prepared statement + validation + generic errors: HTTP 422 for every payload, normal use unchanged. Hiding errors or restricting privileges only limits the attack; preparing and validating stop it." } },
        { phase: "detect", title: { fr: "Journal d’audit et détection", en: "Audit trail and detection" },
          text: { fr: "Piste d’audit en ajout seul, même pour root. Trois signaux sur 24 h : ≥ 5 échecs de connexion (brute force), ≥ 3 refus pour un même acteur (sondage de privilèges), ≥ 10 lectures sensibles (exfiltration).", en: "Append-only audit trail, root included. Three signals over 24 h: ≥ 5 failed logins (brute force), ≥ 3 denials for one actor (privilege probing), ≥ 10 sensitive reads (exfiltration)." } },
        { phase: "harden", title: { fr: "Durcissement du serveur (ma partie)", en: "Server hardening (my part)" },
          text: { fr: "Socket Unix uniquement (port 0), fonctions de fichiers désactivées, configuration figée, mot de passe root aléatoire, MySQL 8.4 LTS : 28 contrôles automatisés sur 11 zones — un port ouvert empêche le serveur de démarrer.", en: "Unix socket only (port 0), file functions disabled, locked configuration, random root password, MySQL 8.4 LTS: 28 automated checks across 11 areas — an open port stops the server from starting." } },
        { phase: "investigate", title: { fr: "Investigation d’incident", en: "Incident investigation" },
          text: { fr: "T0 brute force sur hr.demo → T1 un employé sonde d’autres dossiers (refusé) → T2 dba_ops s’attribue le rôle admin en SQL direct (réussi, mais tracé) → T3 dba_ops tente d’effacer la piste d’audit (refusé).", en: "T0 brute force on hr.demo → T1 an employee probes other records (denied) → T2 dba_ops grants itself the admin role in raw SQL (succeeds, but traced) → T3 dba_ops tries to wipe the audit trail (refused)." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Captures de l’application et des tests", en: "Application and test screenshots" },
          items: [
            { src: "payroll-architecture", cap: { fr: "Architecture en couches : l’application n’accède jamais directement aux tables", en: "Layered architecture: the application never touches the tables directly" } },
            { src: "payroll-matrix", cap: { fr: "Matrice de contrôle d’accès : ce que chaque rôle peut lire ou modifier", en: "Access-control matrix: what each role can read or change" } },
            { src: "payroll-union-before", cap: { fr: "Avant : l’injection UNION exfiltre les identifiants et les empreintes Argon2id", en: "Before: the UNION injection leaks usernames and Argon2id hashes" } },
            { src: "payroll-union-after", cap: { fr: "Après : la même charge est rejetée, aucune donnée extraite", en: "After: the same payload is rejected, no data extracted" } },
            { src: "payroll-monitoring", cap: { fr: "Page de surveillance : rafale d’échecs de connexion signalée", en: "Monitoring page: burst of failed logins flagged" } }
          ] },
        { type: "table", caption: { fr: "Injection SQL : chaque contrôle isolé face aux mêmes payloads", en: "SQL injection: each control isolated against the same payloads" },
          head: ["Payload", { fr: "Avant", en: "Before" }, { fr: "Requête préparée seule", en: "Prepared stmt only" }, { fr: "Validation seule", en: "Validation only" }, { fr: "Erreurs génériques seules", en: "Generic errors only" }, { fr: "Moindre privilège seul", en: "Least privilege only" }, { fr: "Corrigé", en: "Fixed" }],
          rows: [
            ["P1  '", { v: { fr: "erreur 1064 brute", en: "raw 1064 error" }, s: "fail" }, "0", "422", { fr: "erreur générique", en: "generic error" }, "1064", { v: "422", s: "ok" }],
            ["P2  OR '1'='1", { v: { fr: "rôles des autres", en: "others’ roles" }, s: "fail" }, { fr: "1 ligne (les siens)", en: "1 row (own)" }, "422", { fr: "rôles des autres", en: "others’ roles" }, { fr: "rôles des autres", en: "others’ roles" }, { v: "422", s: "ok" }],
            [{ fr: "P4  empreintes", en: "P4  hashes" }, { v: { fr: "6 empreintes", en: "6 hashes" }, s: "fail" }, "0", "422", { fr: "6 empreintes", en: "6 hashes" }, { fr: "bloqué (1143)", en: "blocked (1143)" }, { v: "422", s: "ok" }],
            [{ fr: "P5  salaires", en: "P5  salaries" }, { v: { fr: "salaires", en: "salaries" }, s: "fail" }, "0", "422", { fr: "salaires", en: "salaries" }, { fr: "bloqué (1142)", en: "blocked (1142)" }, { v: "422", s: "ok" }],
            [{ fr: "P6  collègues", en: "P6  colleagues" }, { v: { fr: "5 identités", en: "5 identities" }, s: "fail" }, "0", "422", { fr: "5 identités", en: "5 identities" }, { fr: "5 identités", en: "5 identities" }, { v: "422", s: "ok" }]
          ] },
        { type: "code", caption: { fr: "La piste d’audit résiste même à root", en: "The audit trail resists even root" },
          text: "root> DELETE FROM security_audit_log WHERE id=1;\nERROR 1644 (45000): AUDIT_APPEND_ONLY" },
        { type: "code", caption: { fr: "Signature d’une écriture hors application (étape T2)", en: "Signature of an out-of-app write (step T2)" },
          text: "source            = trigger\napplication actor = NULL\ndb_user           = dba_ops@localhost" }
      ],
      results: [
        { fr: "214 contrôles automatisés sur instances isolées, 10 phases avec preuves rejouables, 0 port réseau exposé par MySQL.", en: "214 automated checks on isolated instances, 10 phases with replayable evidence, 0 network ports exposed by MySQL." },
        { fr: "Restauration prouvée sur une perte de données réelle : 19 contrôles passent.", en: "Restore proven on real data loss: 19 checks pass." }
      ],
      limits: [
        { fr: "Le secret du compte de service déverrouille tous les rôles → coffre de secrets et surveillance de ses connexions.", en: "The service-account secret unlocks every role → secrets vault and monitoring of its connections." },
        { fr: "Un DBA peut supprimer les triggers d’audit → journal dans un schéma hors de sa portée, export hors de l’hôte.", en: "A DBA can drop the audit triggers → audit table in a schema they cannot touch, logs shipped off-host." },
        { fr: "Pas encore de HTTPS (HTTP local uniquement).", en: "No HTTPS yet (local HTTP only)." }
      ],
      lessons: { fr: "La prévention tient là où c’est possible ; là où un administrateur doit garder des privilèges, c’est la détection qui rend l’abus attribuable. Et une sauvegarde logique ne contient pas les GRANT : on ne sait qu’une sauvegarde fonctionne qu’après l’avoir restaurée.", en: "Prevention holds where it can; where an administrator must keep privileges, detection makes abuse attributable. And a logical dump does not contain the GRANTs: you only know a backup works once you have restored it." },
      attack: ["T1190", "T1110.001", "T1098", "T1070"],
      tools: ["MySQL 8.4 LTS", "PHP", "Python", "Argon2id", "AES-256-GCM", "STRIDE", "RBAC", { fr: "Procédures stockées", en: "Stored procedures" }, "Triggers"],
      links: [{ label: "secure_payroll_project", href: "https://github.com/Renzo0023/secure_payroll_project" }]
    },

    /* ===== CASE-04 — PKI / GDS DATAPROTECT ===== */
    {
      id: "pki-gds", code: "CASE-04", featured: true, domain: "defense",
      period: "08/07 – 08/08/2026",
      kind: { fr: "Stage · DATAPROTECT — BU Critical Infrastructure Cybersecurity · en binôme", en: "Internship · DATAPROTECT — Critical Infrastructure Cybersecurity BU · pair work" },
      title: { fr: "PKI industrielle : quand « Good » ne veut pas dire « appliqué »", en: "Industrial PKI: when “Good” does not mean “applied”" },
      summary: { fr: "Rendre exploitable une PKI conteneurisée intégrée à un Global Discovery Server qui gère les certificats d’applications OPC UA — et trouver pourquoi une mise à jour « réussie » ne s’appliquait pas.", en: "Making a containerised PKI integrated with a Global Discovery Server for OPC UA application certificates production-ready — and finding out why a “successful” update was never applied." },
      metric: { value: "9", label: { fr: "fonctions OPC UA du mode Pull validées", en: "OPC UA Pull-mode functions validated" } },
      status: { fr: "Faisabilité démontrée · défaut GDS localisé", en: "Feasibility shown · GDS defect pinpointed" },
      role: { fr: "En binôme : reprise de la PKI (EJBCA, MariaDB, Docker), validation des modes Push et Pull sur deux serveurs OPC UA indépendants, diagnostic des défauts du GDS avec des outils d’analyse système, matrice de validation et analyse des écarts entre laboratoire et production.", en: "In a pair: took over the PKI (EJBCA, MariaDB, Docker), validated Push and Pull modes on two independent OPC UA servers, diagnosed GDS defects with system analysis tools, built a validation matrix and analysed lab-vs-production gaps." },
      context: { fr: "Les échanges OPC UA reposent sur des certificats pour authentifier les applications. Dès qu’elles sont plusieurs, émission, renouvellement et révocation deviennent ingérables à la main : le GDS doit centraliser ce cycle de vie en s’appuyant sur EJBCA via le protocole CMP.", en: "OPC UA relies on certificates to authenticate applications. As soon as there are several, issuing, renewing and revoking become unmanageable by hand: the GDS must centralise that lifecycle, backed by EJBCA over the CMP protocol." },
      steps: [
        { phase: "build", title: { fr: "Fondation PKI", en: "PKI foundation" },
          text: { fr: "EJBCA Community + MariaDB sous Docker, persistance vérifiée, profils de certificat et d’entité finale, enrôlement CMP validé.", en: "EJBCA Community + MariaDB on Docker, persistence checked, certificate and end-entity profiles, CMP enrolment validated." } },
        { phase: "diagnose", title: { fr: "Le GDS ne démarre pas", en: "The GDS will not start" },
          text: { fr: "Bibliothèques Cryptlex manquantes et aucun RPATH dans le binaire (file, ldd, readelf) : chargement local via LD_LIBRARY_PATH, sans modifier /usr/lib.", en: "Missing Cryptlex libraries and no RPATH in the binary (file, ldd, readelf): loaded locally via LD_LIBRARY_PATH, without touching /usr/lib." } },
        { phase: "harden", title: { fr: "Isolation des identités", en: "Identity isolation" },
          text: { fr: "Les serveurs partageaient des ressources cryptographiques : un renouvellement pouvait casser la correspondance certificat–clé d’une autre application. Après isolation, chaque renouvellement est indépendant.", en: "The servers shared cryptographic material: one renewal could break another application’s certificate–key match. After isolation, every renewal is independent." } },
        { phase: "validate", title: { fr: "Push et Pull validés", en: "Push and Pull validated" },
          text: { fr: "Deux serveurs indépendants (ports 4842 et 4843) renouvelés via le GDS ; en Pull, RegisterApplication, StartSigningRequest, StartNewKeyPairRequest, FinishRequest, GetTrustList et les autres fonctions répondent.", en: "Two independent servers (ports 4842 and 4843) renewed through the GDS; in Pull mode, RegisterApplication, StartSigningRequest, StartNewKeyPairRequest, FinishRequest, GetTrustList and the other functions respond." } },
        { phase: "diagnose", title: { fr: "Le succès apparent", en: "The apparent success" },
          text: { fr: "CRL générée, récupérée, transmise, statut « Good »… mais la TrustList active ne change pas. Analyse REST, réseau et du TrustListDataType : SpecifiedLists vaut 0 au lieu de déclarer les listes mises à jour.", en: "CRL generated, fetched, sent, status “Good”… yet the active TrustList never changes. REST, network and TrustListDataType analysis: SpecifiedLists is 0 instead of declaring the updated lists." } },
        { phase: "diagnose", title: { fr: "Clients Pull instables", en: "Unstable Pull clients" },
          text: { fr: "strace révèle un chemin absolu codé en dur ; une CSR absente provoque un SEGV ; LeakSanitizer mesure 1 008 octets de fuite sur 6 allocations. Chaque défaut est attribué : client de démonstration, GDS ou PKI.", en: "strace reveals a hard-coded absolute path; a missing CSR causes a SEGV; LeakSanitizer measures a 1,008-byte leak over 6 allocations. Each defect is attributed: demo client, GDS or PKI." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Schémas et exécutions du laboratoire", en: "Lab diagrams and runs" },
          items: [
            { src: "pki-architecture", cap: { fr: "Architecture générale PKI (EJBCA, MariaDB) – GDS – OPC UA", en: "Overall PKI (EJBCA, MariaDB) – GDS – OPC UA architecture" } },
            { src: "pki-isolation", cap: { fr: "Isolation des identités OPC UA : avant, ressources partagées ; après, une identité par application", en: "OPC UA identity isolation: before, shared resources; after, one identity per application" } },
            { src: "pki-pull-run", cap: { fr: "Scénario Pull exécuté de bout en bout : enregistrement, certificat signé, TrustList, désenregistrement", en: "Pull scenario run end to end: registration, signed certificate, TrustList, unregistration" } },
            { src: "pki-restart", cap: { fr: "Enchaînement des clients Pull : états incohérents sans redémarrage du GDS, succès avec", en: "Chaining Pull clients: inconsistent states without a GDS restart, success with one" } }
          ] },
        { type: "table", caption: { fr: "Matrice de validation (extrait)", en: "Validation matrix (excerpt)" },
          head: [{ fr: "Élément", en: "Item" }, { fr: "Verdict", en: "Verdict" }],
          rows: [
            ["Docker / MariaDB", { v: { fr: "Validé", en: "Validated" }, s: "ok" }],
            ["PKI EJBCA / CA S2OPC / CMP", { v: { fr: "Validé", en: "Validated" }, s: "ok" }],
            [{ fr: "Isolation des identités", en: "Identity isolation" }, { v: { fr: "Validé", en: "Validated" }, s: "ok" }],
            [{ fr: "Mode Push — deux serveurs", en: "Push mode — two servers" }, { v: { fr: "Validé", en: "Validated" }, s: "ok" }],
            [{ fr: "Fonctions principales du mode Pull", en: "Main Pull-mode functions" }, { v: { fr: "Validé", en: "Validated" }, s: "ok" }],
            [{ fr: "CRL : génération, récupération, transmission", en: "CRL: generation, retrieval, transmission" }, { v: { fr: "Validé sous conditions", en: "Validated with conditions" }, s: "partial" }],
            [{ fr: "Clients Pull (CI et interactif)", en: "Pull clients (CI and interactive)" }, { v: { fr: "Validé sous conditions", en: "Validated with conditions" }, s: "partial" }],
            [{ fr: "Intégration CRL / TrustList dans l’état actif", en: "CRL / TrustList applied to active state" }, { v: { fr: "Défaillant", en: "Failing" }, s: "fail" }],
            [{ fr: "Cycle révocation → CRL → rejet", en: "Revocation → CRL → rejection cycle" }, { v: { fr: "Non testé", en: "Not tested" }, s: "untested" }]
          ] },
        { type: "code", caption: { fr: "Démarche de diagnostic du démarrage (reconstituée)", en: "Start-up diagnosis approach (reconstructed)" },
          text: "$ file sgds_main            # binaire, architecture, liaison dynamique\n$ ldd sgds_main             # libLexActivator.so, libLexFloatClient.so : introuvables\n$ readelf -d sgds_main      # ni RPATH ni RUNPATH\n→ libs/ du projet + LD_LIBRARY_PATH, /usr/lib intact" }
      ],
      results: [
        { fr: "Faisabilité démontrée de l’intégration PKI – GDS – OPC UA pour l’émission et le renouvellement des identités.", en: "Feasibility of PKI – GDS – OPC UA integration shown for issuing and renewing identities." },
        { fr: "Défaut du GDS localisé avec preuve technique et recommandations correctives.", en: "GDS defect pinpointed with technical evidence and corrective recommendations." }
      ],
      limits: [
        { fr: "Passage en production : HSM pour les clés, coffre de secrets, haute disponibilité, supervision centralisée, sauvegardes testées, qualification sur équipements industriels réels.", en: "Going to production: HSM for keys, secrets vault, high availability, central monitoring, tested backups, qualification on real industrial equipment." },
        { fr: "Non testés : EST, cycle complet de révocation.", en: "Not tested: EST, full revocation cycle." }
      ],
      lessons: { fr: "Un statut « Good » ou « CRL UPDATE SUCCESS » ne suffit pas : seul l’état final compte. C’est la même discipline qu’un analyste face à une alerte déclarée « résolue ».", en: "A “Good” or “CRL UPDATE SUCCESS” status is not enough: only the final state counts. The same discipline an analyst needs when an alert is declared “resolved”." },
      attack: [],
      tools: ["EJBCA", "MariaDB", "Docker", "PKI / X.509", "CMP", "OPC UA", "GDS (S2OPC)", "strace", "ldd / readelf", "LeakSanitizer", "IEC 62443 / NIST SP 800-82"],
      links: []
    },

    /* ===== CASE-05 — CyberPulse AI ===== */
    {
      id: "cyberpulse", code: "CASE-05", featured: true, domain: "defense",
      period: "2026",
      kind: { fr: "Projet personnel · veille cybersécurité", en: "Personal project · threat intelligence watch" },
      title: { fr: "CyberPulse AI : un agent de veille qui trie ce qui est vraiment exploité", en: "CyberPulse AI: a watch agent that sorts out what is actually being exploited" },
      summary: { fr: "Un agent Python qui collecte chaque jour avis de CERT, catalogue CISA KEV et NVD, note chaque sujet avec un score explicable et envoie à 07:30 un bulletin en français sur Telegram — sans intervention humaine.", en: "A Python agent that collects CERT advisories, the CISA KEV catalogue and NVD every day, scores each topic with an explainable score and sends a French bulletin to Telegram at 07:30 — with no human involved." },
      metric: { value: "138", label: { fr: "tests automatisés, sans réseau ni clé", en: "automated tests, no network or keys needed" } },
      status: { fr: "En service sous Docker", en: "Running on Docker" },
      role: { fr: "Conception et développement de bout en bout : collecte, déduplication, scoring, garde-fous du LLM, notification, déploiement Docker et tests.", en: "End-to-end design and development: collection, de-duplication, scoring, LLM guardrails, notification, Docker deployment and tests." },
      context: { fr: "Suivre l’actualité cyber demande de lire chaque jour des dizaines de sources hétérogènes, et l’essentiel s’y noie. Le biais voulu : faire remonter les vulnérabilités réellement exploitées et les incidents avérés, pas seulement les CVSS élevés.", en: "Keeping up with cyber news means reading dozens of heterogeneous sources every day, and what matters gets lost. The intended bias: surface vulnerabilities that are actually exploited and confirmed incidents, not just high CVSS scores." },
      steps: [
        { phase: "build", title: { fr: "Collecte", en: "Collection" },
          text: { fr: "28 sources déclarées dans un fichier YAML (20 actives) : flux RSS d’éditeurs et de CERT, catalogue CISA KEV, API NVD pour les CVE récentes de CVSS ≥ 9.0.", en: "28 sources declared in a YAML file (20 active): vendor and CERT RSS feeds, the CISA KEV catalogue, the NVD API for recent CVEs with CVSS ≥ 9.0." } },
        { phase: "analyze", title: { fr: "Six étapes déterministes", en: "Six deterministic steps" },
          text: { fr: "Normalisation, classification par mots-clés FR/EN, regroupement en « événements » (deux CVE différentes ne fusionnent jamais), enrichissement CVE/CVSS, puis score — avant tout appel au LLM.", en: "Normalisation, FR/EN keyword classification, grouping into “events” (two different CVEs never merge), CVE/CVSS enrichment, then scoring — before any LLM call." } },
        { phase: "qualify", title: { fr: "Score explicable de 0 à 100", en: "Explainable 0–100 score" },
          text: { fr: "L’exploitation active vaut 40 points si elle vient de KEV, 28 d’un éditeur, 10 de la presse seule — jamais déduite d’un CVSS élevé. Des règles de plancher relèvent le niveau quand une source officielle confirme l’exploitation.", en: "Active exploitation is worth 40 points from KEV, 28 from a vendor, 10 from the press alone — never inferred from a high CVSS. Floor rules raise the level when an official source confirms exploitation." } },
        { phase: "harden", title: { fr: "LLM sous garde-fous", en: "LLM behind guardrails" },
          text: { fr: "Le modèle n’a aucun outil et aucune autorité sur les chiffres : sortie JSON validée par schéma, puis recherche de violations comme une CVE inventée. Sans LLM, l’agent fonctionne en mode dégradé.", en: "The model has no tools and no authority over figures: JSON output validated against a schema, then checked for violations such as an invented CVE. Without an LLM, the agent runs in degraded mode." } },
        { phase: "build", title: { fr: "Exploitation 24 h / 24", en: "24/7 operation" },
          text: { fr: "Docker avec utilisateur non root, heartbeat toutes les 60 s, rattrapage si le bulletin n’est pas parti, envoi « au moins une fois » sans doublon, purge à 90 jours, secrets en variables d’environnement et masqués dans les journaux.", en: "Docker with a non-root user, heartbeat every 60 s, catch-up if the bulletin was not sent, at-least-once delivery without duplicates, 90-day purge, secrets in environment variables and redacted from logs." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Schémas du rapport", en: "Diagrams from the report" },
          items: [
            { src: "cyberpulse-flow", cap: { fr: "Flux de données : des sources (RSS, CISA KEV, NVD) au message Telegram", en: "Data flow: from sources (RSS, CISA KEV, NVD) to the Telegram message" } },
            { src: "cyberpulse-architecture", cap: { fr: "Architecture technique : modules internes et services externes", en: "Technical architecture: internal modules and external services" } }
          ] },
        { type: "table", caption: { fr: "Extrait de la grille de score", en: "Scoring grid excerpt" },
          head: [{ fr: "Composante", en: "Component" }, { fr: "Points", en: "Points" }, { fr: "Règle", en: "Rule" }],
          rows: [
            [{ fr: "Exploitation active", en: "Active exploitation" }, "40 / 28 / 10", { fr: "KEV / éditeur / presse seule — preuve requise, jamais déduite du CVSS", en: "KEV / vendor / press only — evidence required, never inferred from CVSS" }],
            ["Ransomware", "8", { fr: "Bonus si KEV signale un usage par un rançongiciel", en: "Bonus if KEV reports ransomware use" }],
            [{ fr: "Gravité technique (CVSS)", en: "Technical severity (CVSS)" }, "18", { fr: "Proportionnel au CVSS publié par NVD / CNA, jamais généré par le LLM", en: "Proportional to the CVSS published by NVD / CNA, never generated by the LLM" }]
          ] },
        { type: "code", caption: { fr: "Une journée type (fuseau Africa/Casablanca)", en: "A typical day (Africa/Casablanca time zone)" },
          text: "every 60 min   collect → normalize → dedupe → score\nevery 60 s     heartbeat (Docker healthcheck)\n07:30          build + send daily bulletin (Telegram)\nevery 20 min   catch-up if 07:30 was missed (≤ 12 h)\n03:30          purge data older than 90 days" }
      ],
      results: [
        { fr: "138 tests automatisés hors ligne ; reprise exacte d’un envoi interrompu, sans jamais renvoyer un bulletin.", en: "138 offline automated tests; an interrupted send resumes exactly where it stopped, never re-sending a bulletin." },
        { fr: "Rapport honnête : ce qui n’a pas pu être testé (PostgreSQL, plusieurs jours en continu) est écrit « non testé ».", en: "Honest report: what could not be tested (PostgreSQL, several days of continuous running) is labelled “not tested”." }
      ],
      limits: [
        { fr: "Analyse limitée au titre et à l’extrait de chaque article ; pas d’interface web ; base non chiffrée au repos.", en: "Analysis limited to each article’s title and excerpt; no web interface; database not encrypted at rest." }
      ],
      lessons: { fr: "Un LLM est utile pour rédiger, pas pour décider : la priorité d’une vulnérabilité doit rester explicable et traçable.", en: "An LLM is useful for writing, not for deciding: a vulnerability’s priority must stay explainable and traceable." },
      attack: [],
      tools: ["Python 3.11", "httpx", "feedparser", "SQLAlchemy / SQLite", "Pydantic", "APScheduler", "Typer", "Docker", "CISA KEV", "NVD API", "Telegram API", "LLM"],
      links: [{ label: "veille-informatique", href: "https://github.com/Renzo0023/veille-informatique" }]
    },

    /* ===== Autres dossiers ===== */
    {
      id: "mitm", code: "CASE-06", featured: false, domain: "offense",
      period: "2026",
      kind: { fr: "Projet d’équipe · 4 étudiants · Ethical Hacking (UIR)", en: "Team project · 4 students · Ethical Hacking (UIR)" },
      title: { fr: "Homme du milieu par ARP spoofing : attaque, contre-mesure, re-test", en: "ARP-spoofing man-in-the-middle: attack, countermeasure, re-test" },
      summary: { fr: "Interception d’identifiants en clair sur HTTP via Bettercap, puis blocage par entrée ARP statique, vérifié en relançant l’attaque.", en: "Cleartext credentials intercepted over HTTP with Bettercap, then blocked with a static ARP entry, verified by replaying the attack." },
      status: { fr: "Attaque bloquée après contre-mesure", en: "Attack blocked after countermeasure" },
      role: { fr: "Recherche, documentation et mise en place de la présentation : j’ai documenté l’attaque, la contre-mesure et le re-test réalisés par l’équipe, puis préparé la soutenance.", en: "Research, documentation and building the presentation: I documented the attack, the countermeasure and the re-test carried out by the team, then prepared the final presentation." },
      context: { fr: "Lab VMware : victime Windows, attaquant Kali (Bettercap, routage IP activé), serveur Ubuntu hébergeant DVWA en HTTP. Tables ARP dynamiques, aucune protection de niveau LAN (DAI, NAC).", en: "VMware lab: Windows victim, Kali attacker (Bettercap, IP forwarding on), Ubuntu server hosting DVWA over HTTP. Dynamic ARP tables, no LAN-level protection (DAI, NAC)." },
      steps: [
        { phase: "attack", title: { fr: "Empoisonnement ARP", en: "ARP poisoning" },
          text: { fr: "Découverte des hôtes, routage IP activé, ARP spoofing : le trafic de la victime passe par l’attaquant sans coupure visible.", en: "Host discovery, IP forwarding on, ARP spoofing: the victim’s traffic flows through the attacker with no visible outage." } },
        { phase: "detect", title: { fr: "Interception", en: "Interception" },
          text: { fr: "Capture Wireshark : identifiants DVWA lisibles en clair sur HTTP.", en: "Wireshark capture: DVWA credentials readable in cleartext over HTTP." } },
        { phase: "harden", title: { fr: "Contre-mesure", en: "Countermeasure" },
          text: { fr: "Entrée ARP statique pour la passerelle sur le client Windows, vérifiée avec arp -a.", en: "Static ARP entry for the gateway on the Windows client, checked with arp -a." } },
        { phase: "validate", title: { fr: "Re-test", en: "Re-test" },
          text: { fr: "Bettercap relancé : la table ARP reste inchangée, l’attaque échoue sur les adresses protégées.", en: "Bettercap relaunched: the ARP table stays unchanged, the attack fails against protected addresses." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Captures du laboratoire", en: "Lab screenshots" },
          items: [
            { src: "mitm-bettercap", cap: { fr: "Bettercap : découverte des hôtes puis usurpation ARP", en: "Bettercap: host discovery, then ARP spoofing" } },
            { src: "mitm-wireshark", cap: { fr: "Wireshark : la connexion DVWA passe en clair, identifiants lisibles", en: "Wireshark: the DVWA login travels in cleartext, credentials readable" } },
            { src: "mitm-arp-before", cap: { fr: "Avant : l’entrée ARP de la passerelle est dynamique", en: "Before: the gateway’s ARP entry is dynamic" } },
            { src: "mitm-arp-after", cap: { fr: "Après : entrée statique, l’usurpation n’a plus d’effet", en: "After: static entry, spoofing no longer works" } }
          ] }
      ],
      results: [{ fr: "Avant : empoisonnement réussi, identifiants lisibles. Après : entrée statique, empoisonnement inopérant.", en: "Before: poisoning succeeds, credentials readable. After: static entry, poisoning ineffective." }],
      limits: [{ fr: "Les entrées statiques ne passent pas à l’échelle : en entreprise, DAI, DHCP snooping, 802.1X / NAC, segmentation — et HTTPS + HSTS partout.", en: "Static entries do not scale: in a company, DAI, DHCP snooping, 802.1X / NAC, segmentation — and HTTPS + HSTS everywhere." }],
      attack: ["T1557.002", "T1040"],
      tools: ["Kali Linux", "Bettercap", "Wireshark", "DVWA", "VMware"],
      links: []
    },
    {
      id: "zigbee", code: "CASE-07", featured: false, domain: "offense",
      period: { fr: "Mai 2026", en: "May 2026" },
      kind: { fr: "Projet d’équipe · 4 étudiants · Sécurité IoT (UIR)", en: "Team project · 4 students · IoT security (UIR)" },
      title: { fr: "Sécurité Zigbee : 4 attaques simulées sur une maison connectée", en: "Zigbee security: 4 simulated attacks on a smart home" },
      summary: { fr: "Réseau IoT simulé sous Proteus (capteurs de température et de mouvement, coordinateur, nœud attaquant) : rejeu, usurpation, injection de commande et flood, puis contre-mesures.", en: "IoT network simulated in Proteus (temperature and motion sensors, coordinator, attacker node): replay, spoofing, command injection and flood, then countermeasures." },
      status: { fr: "4 / 4 attaques réussies sur l’architecture non sécurisée", en: "4 / 4 attacks succeed on the unsecured design" },
      role: { fr: "Documentation et simulation sous Proteus : mise en place du réseau simulé (Arduino, modules XBee, capteurs LM35 et PIR) et des scénarios d’attaque, puis rédaction du rapport.", en: "Documentation and Proteus simulation: I built the simulated network (Arduino, XBee modules, LM35 and PIR sensors) and the attack scenarios, then wrote the report." },
      context: { fr: "Arduino UNO sous Proteus 8 : end device (LM35 + PIR), coordinateur avec actionneur LED, nœud attaquant ; liaison UART à 9600 bauds en clair.", en: "Arduino UNO in Proteus 8: end device (LM35 + PIR), coordinator with an LED actuator, attacker node; cleartext UART link at 9600 baud." },
      steps: [
        { phase: "attack", title: { fr: "Rejeu", en: "Replay" }, text: { fr: "« MOTION:1 » réinjecté : la LED s’allume sans mouvement — pas de compteur de trames.", en: "“MOTION:1” replayed: the LED turns on without motion — no frame counter." } },
        { phase: "attack", title: { fr: "Usurpation", en: "Spoofing" }, text: { fr: "« TEMP:99 » injecté : le coordinateur affiche 99 °C — pas d’authentification.", en: "“TEMP:99” injected: the coordinator shows 99 °C — no authentication." } },
        { phase: "attack", title: { fr: "Injection et flood", en: "Injection and flood" }, text: { fr: "« LIGHT:ON » exécuté aveuglément ; un flux continu sature l’UART et fait perdre les données légitimes.", en: "“LIGHT:ON” executed blindly; a continuous stream saturates the UART and legitimate data is lost." } },
        { phase: "harden", title: { fr: "Contre-mesures", en: "Countermeasures" }, text: { fr: "AES-128, authentification par Trust Center et Link Key, compteurs de trames et horodatage, MIC, limitation de débit.", en: "AES-128, Trust Center and Link Key authentication, frame counters and timestamps, MIC, rate limiting." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Simulation Proteus", en: "Proteus simulation" },
          items: [
            { src: "zigbee-architecture", cap: { fr: "Architecture simulée : end device, coordinateur, routeurs et nœud attaquant", en: "Simulated architecture: end device, coordinator, routers and attacker node" } },
            { src: "zigbee-injection", cap: { fr: "Injection de commande : le coordinateur exécute « LIGHT:ON » sans vérifier l’émetteur", en: "Command injection: the coordinator runs “LIGHT:ON” without checking the sender" } }
          ] }
      ],
      results: [{ fr: "La sécurité ne s’ajoute pas après coup : sans authentification ni chiffrement, chaque vecteur réussit.", en: "Security is not bolted on afterwards: without authentication or encryption, every vector succeeds." }],
      limits: [{ fr: "Canal radio abstrait par une liaison UART ; suite : modules XBee réels et pile Zigbee complète.", en: "Radio channel abstracted as a UART link; next: real XBee modules and a full Zigbee stack." }],
      attack: [],
      tools: ["C++", "Arduino", "Proteus 8", "UART"],
      links: [{ label: "Project-Securit-Zigbee", href: "https://github.com/Renzo0023/Project-Securit-Zigbee" }]
    },
    {
      id: "research", code: "CASE-08", featured: false, domain: "data",
      period: "29/06 – 31/07/2026",
      kind: { fr: "Stage de recherche · UIR · en binôme", en: "Research internship · UIR · pair work" },
      title: { fr: "Guerre cognitive : la cible décide-t-elle de l’effet d’une manipulation ?", en: "Cognitive warfare: does the target decide a manipulation’s effect?" },
      summary: { fr: "3 207 publications, 8 895 fragments annotés, 23 techniques. Une baseline sans cible, TF-IDF et DistilBERT fine-tuné comparés, résultats validés statistiquement, démonstrateur web.", en: "3,207 posts, 8,895 annotated spans, 23 techniques. A target-blind baseline, TF-IDF and fine-tuned DistilBERT compared, results validated statistically, web demonstrator." },
      status: { fr: "Hypothèse validée dans le protocole étudié", en: "Hypothesis supported within the protocol" },
      role: { fr: "En binôme : analyse exploratoire, protocole de comparaison sans fuite, entraînement et évaluation des modèles, paires minimales, démonstrateur et annotation.", en: "In a pair: exploratory analysis, leak-free comparison protocol, model training and evaluation, minimal pairs, demonstrator and annotation." },
      context: { fr: "Une même technique de manipulation (par exemple désigner un bouc émissaire) produit-elle le même effet stratégique selon qu’elle vise une institution ou une personne ? Les effets ne sont jamais prédits directement : ils sont reconstruits par règle à partir du couple technique + cible.", en: "Does the same manipulation technique (say, scapegoating) produce the same strategic effect whether it targets an institution or a person? Effects are never predicted directly: they are rebuilt by rule from the technique + target pair." },
      steps: [
        { phase: "analyze", title: { fr: "Préparation sans fuite", en: "Leak-free preparation" }, text: { fr: "Filtrage des annotations incohérentes, découpage par groupe de publications pour qu’un même contenu ne soit jamais dans deux ensembles.", en: "Inconsistent annotations filtered out, split by post group so the same content never lands in two sets." } },
        { phase: "build", title: { fr: "Trois modèles", en: "Three models" }, text: { fr: "Baseline sans cible, TF-IDF + régression logistique, DistilBERT fine-tuné (128 tokens, 4 époques, sélection par macro-F1).", en: "Target-blind baseline, TF-IDF + logistic regression, fine-tuned DistilBERT (128 tokens, 4 epochs, macro-F1 selection)." } },
        { phase: "validate", title: { fr: "Validation statistique", en: "Statistical validation" }, text: { fr: "Bootstrap IC 95 % : +0,33 d’accuracy face à la baseline ; DistilBERT corrige 341 erreurs de la baseline, contre 50 dans l’autre sens.", en: "95 % CI bootstrap: +0.33 accuracy over the baseline; DistilBERT fixes 341 baseline errors, against 50 the other way." } },
        { phase: "verify", title: { fr: "Paires minimales", en: "Minimal pairs" }, text: { fr: "Quand seule la cible change : 0 % détecté par la baseline, 20 % par TF-IDF, 90 % par DistilBERT.", en: "When only the target changes: 0 % detected by the baseline, 20 % by TF-IDF, 90 % by DistilBERT." } }
      ],
      evidence: [
        { type: "shots", caption: { fr: "Démonstrateur web", en: "Web demonstrator" },
          items: [
            { src: "research-dashboard", cap: { fr: "Tableau de bord du démonstrateur : scores du meilleur modèle (DistilBERT)", en: "Demonstrator dashboard: best model scores (DistilBERT)" } },
            { src: "research-pairs", cap: { fr: "Paires minimales : seule la cible change, et l’effet prédit change avec elle", en: "Minimal pairs: only the target changes, and the predicted effect follows" } }
          ] },
        { type: "table", caption: { fr: "Résultats sur le jeu de test", en: "Test-set results" },
          head: [{ fr: "Modèle", en: "Model" }, { fr: "Accuracy (cible)", en: "Accuracy (target)" }, { fr: "Macro-F1 (cible)", en: "Macro-F1 (target)" }, { fr: "Exact match (effets)", en: "Exact match (effects)" }],
          rows: [
            [{ fr: "Sans cible", en: "Target-blind" }, "0.39", "0.22", "0.51"],
            ["TF-IDF", "0.57", "0.48", "0.63"],
            ["DistilBERT", { v: "0.71", s: "ok" }, { v: "0.61", s: "ok" }, { v: "0.75", s: "ok" }]
          ] }
      ],
      results: [{ fr: "L’effet stratégique dépend du couple technique × cible, pas de la technique seule.", en: "The strategic effect depends on the technique × target pair, not on the technique alone." }],
      limits: [{ fr: "Un seul seed d’entraînement, corpus anglophone spécifique, paires minimales en nombre réduit.", en: "Single training seed, specific English-language corpus, small number of minimal pairs." }],
      lessons: { fr: "Formuler une hypothèse, mesurer, puis vérifier que le gain est solide : la même rigueur que pour qualifier une alerte.", en: "State a hypothesis, measure, then check the gain is robust: the same rigour as triaging an alert." },
      attack: [],
      tools: ["Python", "scikit-learn", "Hugging Face Transformers", "DistilBERT", "FastAPI", "React / TypeScript", "Label Studio"],
      links: []
    },
    {
      id: "smart-guide", code: "CASE-09", featured: false, domain: "data", light: true,
      period: { fr: "Janv. 2026", en: "Jan 2026" },
      kind: { fr: "Projet d’équipe · 5 étudiants · IA", en: "Team project · 5 students · AI" },
      title: { fr: "Morocco Smart Guide — assistant de voyage RAG", en: "Morocco Smart Guide — RAG travel assistant" },
      summary: { fr: "Itinéraires personnalisés et chatbot contextuel FR/EN : FastAPI, LangChain, index vectoriel FAISS, embeddings multilingues, LLM Mistral-7B-Instruct via Hugging Face.", en: "Personalised itineraries and a contextual FR/EN chatbot: FastAPI, LangChain, FAISS vector index, multilingual embeddings, Mistral-7B-Instruct via Hugging Face." },
      tools: ["Python", "FastAPI", "LangChain", "FAISS", "Hugging Face"],
      links: [{ label: "Morocco_Smart_Guide", href: "https://github.com/Renzo0023/Morocco_Smart_Guide" }]
    },
    {
      id: "cloud-attendance", code: "CASE-10", featured: false, domain: "dev", light: true,
      period: { fr: "Déc. 2025", en: "Dec 2025" },
      kind: { fr: "Projet d’équipe · Cloud computing", en: "Team project · Cloud computing" },
      title: { fr: "Cloud Attendance — présence par reconnaissance faciale", en: "Cloud Attendance — face-recognition attendance" },
      summary: { fr: "Architecture serverless Azure (Static Web Apps, Functions Python, Blob Storage, Custom Vision, MySQL, SendGrid). Jeu de données consenti, chiffrement au repos et en transit, usage pédagogique.", en: "Serverless Azure architecture (Static Web Apps, Python Functions, Blob Storage, Custom Vision, MySQL, SendGrid). Consented dataset, encryption at rest and in transit, educational use." },
      tools: ["Azure", "Python", "React", "Custom Vision"],
      links: [{ label: { fr: "Dépôt de l’équipe", en: "Team repository" }, href: "https://github.com/marwanecisse/Cloud-attendance" }]
    },
    {
      id: "attestations", code: "CASE-11", featured: false, domain: "dev", light: true,
      period: "2026",
      kind: { fr: "Projet · sécurité web", en: "Project · web security" },
      title: { fr: "Gestionnaire d’attestations RH", en: "HR certificate manager" },
      summary: { fr: "Demandes d’attestations employé / administrateur : requêtes préparées contre l’injection SQL, contrôle d’accès par rôle, sessions, échappement des sorties, génération de PDF.", en: "Employee / admin certificate requests: prepared statements against SQL injection, role-based access control, sessions, output escaping, PDF generation." },
      tools: ["PHP 8", "PDO", "MySQL / MariaDB", "Bootstrap 5"],
      links: [{ label: "Gestionnaire-d-Attestations", href: "https://github.com/Renzo0023/Gestionnaire-d-Attestations" }]
    },
    {
      id: "culture", code: "CASE-12", featured: false, domain: "dev", light: true,
      period: { fr: "Juin 2025", en: "June 2025" },
      kind: { fr: "Projet universitaire · 2 auteurs", en: "University project · 2 authors" },
      title: { fr: "Base de données du roman marocain francophone", en: "French-language Moroccan novel database" },
      summary: { fr: "Interface publique et administration, recherche dynamique (Fetch / JSON), API PHP avec PDO et bonnes pratiques de sécurité web.", en: "Public and admin interfaces, dynamic search (Fetch / JSON), PHP API with PDO and web security good practices." },
      tools: ["PHP", "PDO", "TailwindCSS", "AJAX"],
      links: [{ label: "projet_culture_bdd", href: "https://github.com/Renzo0023/projet_culture_bdd" }]
    }
  ],

  /* ------------------------------------------------------------------------
     Parcours (journal d'événements)
     ------------------------------------------------------------------------ */
  experience: [
    { from: "2026-08-10", to: "2026-09-10", tag: "AUDIT", case: "web-audit",
      org: "4D Business Consulting (4DBC) × IFGICT", place: { fr: "Rabat (hybride)", en: "Rabat (hybrid)" },
      role: { fr: "Stagiaire en audit de sécurité — tests d’intrusion", en: "Security audit intern — penetration testing" },
      points: [
        { fr: "Deux tests d’intrusion web en boîte noire selon l’OWASP Testing Guide, de la reconnaissance à la qualification des constats par gravité.", en: "Two black-box web penetration tests following the OWASP Testing Guide, from reconnaissance to severity triage." },
        { fr: "Chaque alerte d’OWASP ZAP vérifiée manuellement avec Burp Suite pour écarter les faux positifs, dans un cadre d’engagement strict.", en: "Every OWASP ZAP alert manually checked with Burp Suite to rule out false positives, within strict rules of engagement." },
        { fr: "Deux rapports techniques : preuves, impact et corrections recommandées pour chaque constat.", en: "Two technical reports: evidence, impact and recommended fixes for every finding." }
      ] },
    { from: "2026-07-08", to: "2026-08-08", tag: "PKI / OT", case: "pki-gds",
      org: "DATAPROTECT — Critical Infrastructure Cybersecurity", place: "Casablanca (CasaNearshore)",
      role: { fr: "Stagiaire cybersécurité des infrastructures industrielles", en: "Industrial infrastructure cybersecurity intern" },
      points: [
        { fr: "En binôme, reprise d’une PKI conteneurisée intégrée à un Global Discovery Server pour centraliser les certificats OPC UA.", en: "In a pair, took over a containerised PKI integrated with a Global Discovery Server to centralise OPC UA certificates." },
        { fr: "Validation des modes Push et Pull sur deux serveurs OPC UA indépendants.", en: "Validated Push and Pull modes on two independent OPC UA servers." },
        { fr: "Défauts du GDS identifiés avec des outils d’analyse système ; matrice de validation et écarts lab ↔ production.", en: "GDS defects identified with system analysis tools; validation matrix and lab ↔ production gaps." }
      ] },
    { from: "2026-06-29", to: "2026-07-31", tag: { fr: "RECHERCHE", en: "RESEARCH" }, case: "research",
      org: { fr: "Université Internationale de Rabat (UIR)", en: "International University of Rabat (UIR)" }, place: { fr: "Salé", en: "Salé" },
      role: { fr: "Stagiaire recherche — détection et IA appliquée à la cybersécurité", en: "Research intern — detection and AI applied to cybersecurity" },
      points: [
        { fr: "Détection automatique de désinformation : annotation (Label Studio) et analyse exploratoire.", en: "Automatic disinformation detection: annotation (Label Studio) and exploratory analysis." },
        { fr: "En binôme, comparaison baseline / TF-IDF / DistilBERT fine-tuné, validation statistique et démonstrateur.", en: "In a pair, compared baseline / TF-IDF / fine-tuned DistilBERT, statistical validation and demonstrator." }
      ] },
    { from: "2025-07", to: "2025-08", tag: "DEV", case: null,
      org: "SEOCOM", place: { fr: "Marrakech", en: "Marrakesh" },
      role: { fr: "Stagiaire développement web", en: "Web development intern" },
      points: [
        { fr: "Formé seul à Laravel, j’ai développé en un mois un logiciel complet de gestion immobilière (Laravel / MySQL, MVC).", en: "Self-taught in Laravel, I built a complete real-estate management application in one month (Laravel / MySQL, MVC)." },
        { fr: "Quatre profils (administrateur, agent, client, propriétaire) avec leurs propres droits d’accès pour protéger transactions et contrats.", en: "Four profiles (admin, agent, client, owner), each with its own access rights to protect transactions and contracts." },
        { fr: "Recherche multicritère, tableaux de bord, messagerie interne et automatisation des documents.", en: "Multi-criteria search, dashboards, internal messaging and document automation." }
      ] }
  ],

  /* ------------------------------------------------------------------------
     Compétences — level : pro (stage) | project | learning
     src : codes de dossiers (sans le préfixe « CASE- »)
     ------------------------------------------------------------------------ */
  skills: [
    { domain: { fr: "Détection & réponse", en: "Detection & response" }, items: [
      { name: { fr: "Qualification d’alertes, faux positifs", en: "Alert triage, false positives" }, level: "pro", src: ["web-audit"] },
      { name: { fr: "Analyse de journaux (Event IDs, auth.log)", en: "Log analysis (Event IDs, auth.log)" }, level: "project", src: ["enterprise-os"] },
      { name: { fr: "Corrélation d’événements", en: "Event correlation" }, level: "project", src: ["enterprise-os", "securepayroll"] },
      { name: { fr: "Investigation d’incident", en: "Incident investigation" }, level: "project", src: ["securepayroll"] },
      { name: { fr: "Veille CVE / CISA KEV", en: "CVE / CISA KEV watch" }, level: "pro", src: ["web-audit", "cyberpulse"] },
      { name: "Fail2Ban", level: "project", src: ["enterprise-os"] },
      { name: "SIEM · Splunk", level: "learning", src: [] }
    ] },
    { domain: { fr: "Audit & tests d’intrusion", en: "Audit & penetration testing" }, items: [
      { name: "OWASP Testing Guide / Top 10", level: "pro", src: ["web-audit"] },
      { name: "Burp Suite", level: "pro", src: ["web-audit"] },
      { name: "OWASP ZAP", level: "pro", src: ["web-audit"] },
      { name: "NVD · WPScan · Patchstack", level: "pro", src: ["web-audit"] },
      { name: "Nmap · Hydra", level: "project", src: ["enterprise-os"] },
      { name: { fr: "Injection SQL", en: "SQL injection" }, level: "project", src: ["securepayroll"] },
      { name: "MITM · Bettercap · Wireshark", level: "project", src: ["mitm"] },
      { name: "OpenVAS", level: "project", src: [] }
    ] },
    { domain: { fr: "Systèmes & réseaux", en: "Systems & networks" }, items: [
      { name: { fr: "Durcissement Linux (SSH, PAM, permissions)", en: "Linux hardening (SSH, PAM, permissions)" }, level: "project", src: ["enterprise-os"] },
      { name: "Windows Server · Active Directory", level: "project", src: ["enterprise-os"] },
      { name: "Docker", level: "pro", src: ["pki-gds", "cyberpulse"] },
      { name: "TCP/IP · DNS · HTTP(S)", level: "project", src: ["mitm"] },
      { name: "Azure · AWS", level: "project", src: ["cloud-attendance"] }
    ] },
    { domain: { fr: "PKI & sécurité des données", en: "PKI & data security" }, items: [
      { name: "PKI / X.509 · EJBCA · CMP", level: "pro", src: ["pki-gds"] },
      { name: "OPC UA · GDS", level: "pro", src: ["pki-gds"] },
      { name: { fr: "Diagnostic bas niveau (strace, ldd, readelf)", en: "Low-level diagnosis (strace, ldd, readelf)" }, level: "pro", src: ["pki-gds"] },
      { name: { fr: "Moindre privilège MySQL (RBAC)", en: "MySQL least privilege (RBAC)" }, level: "project", src: ["securepayroll"] },
      { name: "AES-256-GCM · Argon2id", level: "project", src: ["securepayroll"] }
    ] },
    { domain: { fr: "Développement & IA", en: "Development & AI" }, items: [
      { name: "Python", level: "pro", src: ["research", "cyberpulse"] },
      { name: "FastAPI · React / TypeScript", level: "pro", src: ["research"] },
      { name: "PHP · Laravel", level: "pro", src: ["attestations"] },
      { name: { fr: "NLP · DistilBERT", en: "NLP · DistilBERT" }, level: "pro", src: ["research"] },
      { name: { fr: "LLM avec garde-fous", en: "LLM with guardrails" }, level: "project", src: ["cyberpulse"] },
      { name: "RAG · LangChain · FAISS", level: "project", src: ["smart-guide"] },
      { name: "C / C++", level: "project", src: ["zigbee"] }
    ] }
  ],

  /* ------------------------------------------------------------------------
     Couverture MITRE ATT&CK (techniques jouées en lab, avec la trace observée)
     ------------------------------------------------------------------------ */
  attack: [
    { tactic: { fr: "Découverte", en: "Discovery" }, techniques: [
      { id: "T1046", name: "Network Service Discovery", seen: { fr: "Nmap : SMB 445, Kerberos 88, SSH 22", en: "Nmap: SMB 445, Kerberos 88, SSH 22" }, case: "enterprise-os" },
      { id: "T1087", name: "Account Discovery", seen: { fr: "Énumération via la pré-authentification Kerberos", en: "Enumeration via Kerberos pre-auth" }, case: "enterprise-os" },
      { id: "T1135", name: "Network Share Discovery", seen: { fr: "Énumération SMB", en: "SMB enumeration" }, case: "enterprise-os" }
    ] },
    { tactic: { fr: "Accès aux identifiants", en: "Credential access" }, techniques: [
      { id: "T1110.001", name: "Password Guessing", seen: { fr: "4625 ×553 · « Failed password » dans auth.log", en: "4625 ×553 · “Failed password” in auth.log" }, case: "enterprise-os" },
      { id: "T1552.001", name: "Credentials In Files", seen: { fr: "Fichier de motifs de mots de passe dans /shared", en: "Password-pattern file in /shared" }, case: "enterprise-os" },
      { id: "T1557.002", name: "ARP Cache Poisoning", seen: { fr: "arp -a : MAC de la passerelle usurpée", en: "arp -a: spoofed gateway MAC" }, case: "mitm" },
      { id: "T1040", name: "Network Sniffing", seen: { fr: "Wireshark : identifiants HTTP en clair", en: "Wireshark: cleartext HTTP credentials" }, case: "mitm" }
    ] },
    { tactic: { fr: "Accès initial", en: "Initial access" }, techniques: [
      { id: "T1078", name: "Valid Accounts", seen: { fr: "4624 après la rafale · « Accepted password »", en: "4624 after the burst · “Accepted password”" }, case: "enterprise-os" },
      { id: "T1190", name: "Exploit Public-Facing Application", seen: { fr: "Injection SQL → HTTP 422 après correction", en: "SQL injection → HTTP 422 once fixed" }, case: "securepayroll" }
    ] },
    { tactic: { fr: "Mouvement latéral", en: "Lateral movement" }, techniques: [
      { id: "T1021.002", name: "SMB / Windows Admin Shares", seen: { fr: "4776 : NTLM via SMB, exécution à distance", en: "4776: NTLM over SMB, remote execution" }, case: "enterprise-os" }
    ] },
    { tactic: { fr: "Persistance", en: "Persistence" }, techniques: [
      { id: "T1136", name: "Create Account", seen: { fr: "4720 « RealAdmin » · useradd « tester »", en: "4720 “RealAdmin” · useradd “tester”" }, case: "enterprise-os" },
      { id: "T1098", name: "Account Manipulation", seen: { fr: "4672 · rôle admin octroyé en SQL, tracé par trigger", en: "4672 · admin role granted in SQL, traced by trigger" }, case: "securepayroll" }
    ] },
    { tactic: { fr: "Collecte & évasion", en: "Collection & evasion" }, techniques: [
      { id: "T1039", name: "Data from Network Shared Drive", seen: { fr: "Fichier sensible récupéré sur un partage SMB", en: "Sensitive file pulled from an SMB share" }, case: "enterprise-os" },
      { id: "T1070", name: "Indicator Removal", seen: { fr: "DELETE sur la piste d’audit → ERROR 1644", en: "DELETE on the audit trail → ERROR 1644" }, case: "securepayroll" }
    ] }
  ],

  /* ------------------------------------------------------------------------
     Certifications, formation, langues
     ------------------------------------------------------------------------ */
  certGroups: [
    { title: { fr: "Systèmes & sécurité offensive", en: "Systems & offensive security" }, items: [
      { name: { fr: "Ethical Hacker", en: "Ethical Hacker" }, issuer: "Cisco", date: { fr: "mars 2026", en: "March 2026" }, img: "assets/badges/cisco-ethical-hacker.png", url: "https://www.credly.com/badges/fc5f34ff-386a-4949-b40e-68fafbbf16a1/public_url" },
      { name: "Red Hat System Administration I (RH124)", issuer: "Red Hat Academy", date: { fr: "mai 2026", en: "May 2026" }, img: "assets/badges/rh124.png", url: "https://www.credly.com/badges/da7ea0f6-ddf9-4a25-a38b-65b9ff3dd8ef/public_url" },
      { name: "Red Hat System Administration II (RH134)", issuer: "Red Hat Academy", date: { fr: "mai 2026", en: "May 2026" }, img: "assets/badges/rh134.png", url: "https://www.credly.com/badges/a7d204c1-e382-4760-88db-254fc7980f34/public_url" }
    ] },
    { title: { fr: "Risques, infrastructures critiques & cloud", en: "Risk, critical infrastructure & cloud" }, items: [
      { name: "OPSWAT Introduction to Critical Infrastructure Protection (ICIP)", issuer: "OPSWAT", date: { fr: "sept. 2026", en: "Sept. 2026" }, img: "assets/badges/opswat-icip.png", url: "https://www.credly.com/badges/a49287bd-6321-40bc-b846-f2aff943e38e/public_url" },
      { name: "OPSWAT Cybersecurity Fundamentals Associate (OCFA)", issuer: "OPSWAT", date: { fr: "sept. 2026", en: "Sept. 2026" }, img: "assets/badges/opswat-ocfa.png", url: "https://www.credly.com/badges/e61ba730-911a-4915-8216-5e1623817797/public_url" },
      { name: "AWS Academy Graduate — Cloud Security Foundations", issuer: "Amazon Web Services", date: { fr: "oct. 2026", en: "Oct. 2026" }, img: "assets/badges/aws-academy-cloud-security-foundations.png", url: "https://www.credly.com/badges/0e4b9fd6-a2f7-465f-9749-8144d5861527/public_url" },
      { name: { fr: "Introduction à la méthode EBIOS Risk Manager", en: "Introduction to the EBIOS Risk Manager method" }, issuer: "Club EBIOS (ANSSI)", date: { fr: "oct. 2026", en: "Oct. 2026" }, img: "assets/badges/ebios-risk-manager-anssi.png", url: null }
    ] }
  ],
  learning: [{ fr: "Splunk — en formation", en: "Splunk — in training" }],

  education: [
    { years: { fr: "2025 – aujourd’hui", en: "2025 – present" }, school: { fr: "Université Internationale de Rabat (UIR)", en: "International University of Rabat (UIR)" }, degree: { fr: "Cycle ingénieur — cybersécurité, 5ᵉ année", en: "Engineering degree — cybersecurity, 5th year" }, place: { fr: "Salé, Maroc", en: "Salé, Morocco" } },
    { years: "2024 – 2025", school: { fr: "École Marocaine d’Ingénierie (EMG)", en: "Moroccan School of Engineering (EMG)" }, degree: { fr: "Cycle ingénieur — génie informatique", en: "Engineering degree — computer science" }, place: { fr: "Rabat, Maroc", en: "Rabat, Morocco" } },
    { years: "2022 – 2024", school: "CPGE La Salle", degree: { fr: "Classes préparatoires Maths – Physique (MP)", en: "Preparatory classes, Maths – Physics (MP)" }, place: { fr: "Ouagadougou, Burkina Faso", en: "Ouagadougou, Burkina Faso" } }
  ],

  languages: [
    { name: { fr: "Français", en: "French" }, level: { fr: "Courant", en: "Fluent" }, value: 5 },
    { name: { fr: "Anglais", en: "English" }, level: { fr: "Intermédiaire (technique)", en: "Intermediate (technical)" }, value: 3 }
  ],

  /* Trois preuves du résumé « 30 secondes » */
  summaryProofs: [
    { case: "web-audit", text: { fr: "38 constats d’audit web qualifiés à la main, faux positifs écartés (stage 4DBC × IFGICT).", en: "38 web audit findings triaged by hand, false positives ruled out (4DBC × IFGICT internship)." } },
    { case: "enterprise-os", text: { fr: "Lab AD / Linux : 553 échecs 4625 corrélés, serveur Ubuntu durci, attaques rejouées en échec.", en: "AD / Linux lab: 553 Event 4625 failures correlated, Ubuntu server hardened, replayed attacks fail." } },
    { case: "cyberpulse", text: { fr: "CyberPulse AI : agent de veille CVE / CISA KEV en service sous Docker, 138 tests automatisés.", en: "CyberPulse AI: CVE / CISA KEV watch agent running on Docker, 138 automated tests." } }
  ],
  summarySkills: ["Analyse de journaux", "Qualification d’alertes", "Burp Suite · ZAP", "Durcissement Linux", "Active Directory", "PKI / X.509", "Python", "Docker"],
  summarySkillsEn: ["Log analysis", "Alert triage", "Burp Suite · ZAP", "Linux hardening", "Active Directory", "PKI / X.509", "Python", "Docker"]
};
