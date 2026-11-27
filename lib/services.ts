import type { Locale } from "@/lib/i18n/config";

export type IconName =
  | "arrow"
  | "check"
  | "key"
  | "search"
  | "wallet"
  | "monitor"
  | "lock"
  | "users"
  | "globe"
  | "book"
  | "clock"
  | "alert"
  | "file"
  | "shield"
  | "phone"
  | "mail"
  | "pin";

export type ServiceSection = {
  title: string;
  text?: string;
  bullets?: string[];
};

export type Service = {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  short: string;
  home: boolean;
  intro: string;
  sections: ServiceSection[];
  aside: { label: string; value: string }[];
  meta: {
    delay: string;
    note: string;
    noteIcon?: IconName;
  };
};

const frServices: Service[] = [
  {
    id: "comptes",
    title: "Récupération de comptes et d'accès",
    subtitle:
      "Messagerie, réseaux sociaux, espaces professionnels et services en ligne.",
    icon: "key",
    short:
      "Reprendre la main sur une messagerie, un réseau social ou un espace professionnel détourné, sécuriser les accès et mesurer l'étendue de la compromission.",
    home: true,
    intro:
      "Un mot de passe modifié, une double authentification activée par un tiers, une adresse de récupération détournée : la perte d'accès à un compte peut paralyser une activité entière. Nous analysons les traces disponibles, identifions le mode d'intrusion et mettons en œuvre les procédures de récupération adaptées à chaque plateforme.",
    sections: [
      {
        title: "Concrètement",
        bullets: [
          "Analyse des journaux de connexion et des sessions actives ;",
          "identification des points d'entrée et des accès persistants laissés par l'attaquant ;",
          "accompagnement dans les procédures de récupération et de vérification d'identité ;",
          "suppression des accès non autorisés, réinitialisation des secrets et activation d'une authentification forte ;",
          "revue des règles de transfert, des applications tierces connectées et des adresses de secours.",
        ],
      },
      {
        title: "Ce que vous obtenez",
        text: "Un accès rétabli lorsque la plateforme le permet, une configuration durcie et un rapport expliquant l'origine probable de la compromission. Nous vous indiquons clairement les limites lorsque la récupération dépend d'un tiers.",
      },
    ],
    aside: [
      { label: "Pour qui", value: "Particuliers, indépendants, TPE et PME." },
      {
        label: "Délai",
        value: "24 à 72 heures selon la plateforme et les éléments disponibles.",
      },
      {
        label: "Prérequis",
        value: "Preuve de titularité du compte et autorisation écrite.",
      },
    ],
    meta: {
      delay: "Réponse sous 2 heures ouvrées",
      note: "Autorisation écrite requise",
    },
  },
  {
    id: "investigation",
    title: "Investigation numérique et preuve",
    subtitle:
      "Reconstituer les faits, documenter les traces, produire un dossier exploitable.",
    icon: "search",
    short:
      "Reconstituer les faits à partir des journaux, appareils et échanges disponibles, puis produire un rapport exploitable par un avocat, un assureur ou les autorités.",
    home: true,
    intro:
      "Face à une usurpation, une fuite de données, un soupçon de compromission interne ou une fraude, les souvenirs et les captures d'écran ne suffisent pas. Nous collectons et ordonnons les éléments techniques pour établir une chronologie fiable et distinguer les faits des hypothèses.",
    sections: [
      {
        title: "Notre approche",
        bullets: [
          "Entretien de cadrage pour délimiter les faits et les supports concernés ;",
          "collecte non destructive des journaux, métadonnées, courriels et traces système ;",
          "analyse chronologique et corrélation des sources ;",
          "rédaction d'un rapport factuel, avec annexes techniques et limites de l'analyse ;",
          "restitution orale et accompagnement lors de la transmission à un tiers.",
        ],
      },
      {
        title: "Un rapport utilisable",
        text: "Le rapport est rédigé pour être compris par un non-spécialiste tout en restant vérifiable par un expert. Il peut être transmis à votre avocat, à votre assureur, à votre direction ou aux autorités compétentes.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "Particuliers, entreprises, associations, services juridiques.",
      },
      {
        label: "Délai",
        value: "3 à 10 jours ouvrés selon le volume de données.",
      },
      {
        label: "Prérequis",
        value: "Autorisation écrite et accès aux supports concernés.",
      },
    ],
    meta: {
      delay: "3 à 10 jours ouvrés",
      note: "Rapport écrit et annexes",
    },
  },
  {
    id: "fraude",
    title: "Fraude, arnaques et traçage des fonds",
    subtitle:
      "Faux investissements, phishing, faux support, virements et crypto-actifs.",
    icon: "wallet",
    short:
      "Analyser des transactions, identifier les flux et constituer un dossier technique. Nous ne promettons pas de récupération miracle : nous documentons ce qui peut l'être, avec méthode.",
    home: true,
    intro:
      "Les escroqueries numériques suivent souvent des schémas répétitifs : une plateforme crédible, un rendement attractif, puis une demande de frais avant toute restitution. Nous analysons les éléments disponibles pour qualifier le mécanisme, documenter les flux et préparer les démarches utiles.",
    sections: [
      {
        title: "Ce que nous analysons",
        bullets: [
          "Échanges, courriels, sites et coordonnées utilisés par les auteurs ;",
          "relevés bancaires et transactions, afin d'identifier les bénéficiaires déclarés ;",
          "transactions en crypto-actifs et adresses blockchain impliquées, dans la limite des informations publiques ;",
          "cohérence du scénario et indices de structuration de la fraude ;",
          "constitution d'un dossier chronologique destiné à la banque, à l'avocat ou à la plainte.",
        ],
      },
      {
        title: "Des engagements clairs",
        text: "Nous ne garantissons jamais la récupération des fonds : celle-ci dépend des banques, des plateformes et des autorités. Notre rôle est de documenter, d'orienter et d'augmenter vos chances d'obtenir une réponse utile dans les délais appropriés.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "Victimes de fraudes en ligne et d'arnaques à l'investissement.",
      },
      {
        label: "Délai",
        value: "3 à 15 jours selon la nature des transactions.",
      },
      {
        label: "Important",
        value: "Aucune récupération ne peut être garantie.",
      },
    ],
    meta: {
      delay: "3 à 15 jours",
      note: "Pas de promesse de récupération",
      noteIcon: "alert",
    },
  },
  {
    id: "audit",
    title: "Audit de sécurité et test d'intrusion",
    subtitle:
      "Site web, application, réseau, poste de travail et configuration cloud.",
    icon: "monitor",
    short:
      "Site web, application, réseau ou poste de travail : identifier les vulnérabilités avant qu'elles ne soient exploitées et fournir un plan de correction priorisé.",
    home: true,
    intro:
      "Un audit identifie ce qu'un attaquant pourrait exploiter avant qu'il ne le fasse. Nous travaillons sur un périmètre défini par écrit, avec des tests proportionnés à votre activité et sans interrompre la production.",
    sections: [
      {
        title: "Déroulement type",
        bullets: [
          "Cadrage du périmètre, du calendrier de test et des règles d'engagement ;",
          "collecte d'informations et cartographie des services exposés ;",
          "tests de vulnérabilités et exploitation contrôlée des failles confirmées ;",
          "revue des configurations, des accès et des sauvegardes ;",
          "rapport priorisé par criticité, avec preuves et recommandations de correction.",
        ],
      },
      {
        title: "Après l'audit",
        text: "Nous restons disponibles pour valider les corrections, répondre aux questions de vos prestataires et planifier un test de contrôle. Une restitution en visioconférence est systématiquement proposée.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "PME, éditeurs, e-commerce, associations, collectivités.",
      },
      { label: "Délai", value: "1 à 3 semaines selon le périmètre." },
      {
        label: "Prérequis",
        value: "Contrat et autorisation écrite du responsable du système.",
      },
    ],
    meta: {
      delay: "1 à 3 semaines",
      note: "Rapport priorisé et restitution",
    },
  },
  {
    id: "appareils",
    title: "Sécurisation des appareils et des données",
    subtitle: "Ordinateurs, smartphones, comptes en ligne et sauvegardes.",
    icon: "lock",
    short:
      "Détection de logiciels espions, nettoyage, durcissement des accès, sauvegardes et authentification forte. Une remise en état durable, pas un simple dépannage.",
    home: true,
    intro:
      "Un appareil qui chauffe, se décharge anormalement ou affiche une activité inattendue n'est pas nécessairement espionné. À l'inverse, un logiciel de surveillance peut rester totalement discret. Nous réalisons une analyse méthodique avant toute conclusion.",
    sections: [
      {
        title: "Diagnostic et remise en état",
        bullets: [
          "Recherche de logiciels de surveillance, de profils de configuration suspects et d'applications cachées ;",
          "analyse des connexions sortantes et des comptes associés à l'appareil ;",
          "nettoyage ou réinstallation contrôlée, avec sauvegarde préalable des données utiles ;",
          "durcissement du système, mise à jour et réglages de confidentialité ;",
          "mise en place de sauvegardes, d'un gestionnaire de mots de passe et d'une double authentification.",
        ],
      },
      {
        title: "Prévention",
        text: "Nous remettons une fiche de configuration adaptée à votre usage, afin que les réglages essentiels restent en place après notre intervention. Pour les entreprises, une procédure interne peut être rédigée.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "Particuliers, familles, indépendants, petites structures.",
      },
      { label: "Délai", value: "1 à 3 jours ouvrés." },
      {
        label: "Prérequis",
        value: "Remise volontaire de l'appareil et de ses codes.",
      },
    ],
    meta: {
      delay: "1 à 3 jours ouvrés",
      note: "Fiche de configuration remise",
    },
  },
  {
    id: "victimes",
    title: "Accompagnement des victimes",
    subtitle:
      "Usurpation d'identité, chantage, harcèlement, fraude et atteinte à la réputation.",
    icon: "users",
    short:
      "Usurpation d'identité, chantage, harcèlement ou arnaque : assistance technique, préservation des preuves et orientation vers les professionnels compétents.",
    home: true,
    intro:
      "Une attaque numérique est aussi une épreuve personnelle. Notre rôle est de sortir la personne de l'urgence, de préserver les preuves et de l'orienter vers les bons interlocuteurs : avocat, associations d'aide aux victimes, autorités, plateformes concernées.",
    sections: [
      {
        title: "Notre accompagnement",
        bullets: [
          "Évaluation de la situation et des risques immédiats ;",
          "conseils de préservation des preuves, sans manipulation des supports ;",
          "aide à la rédaction d'un compte rendu factuel et d'une plainte ;",
          "signalements auprès des plateformes et des dispositifs publics compétents ;",
          "coordination avec votre avocat et suivi jusqu'à la stabilisation de la situation.",
        ],
      },
      {
        title: "Une écoute sans jugement",
        text: "Les situations que nous traitons sont variées et souvent intimes. Chaque échange est confidentiel et conduit avec le respect dû à la personne, sans minimiser ni dramatiser les faits.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "Particuliers, familles, salariés et dirigeants.",
      },
      {
        label: "Délai",
        value: "Premier échange sous 24 heures ouvrées.",
      },
      {
        label: "Complément",
        value: "Orientation vers un avocat partenaire si nécessaire.",
      },
    ],
    meta: {
      delay: "Premier échange sous 24 h",
      note: "Confidentialité renforcée",
    },
  },
  {
    id: "osint",
    title: "Veille et empreinte numérique",
    subtitle: "Ce que l'on trouve sur vous, ce qui a fuité, ce qu'il faut retirer.",
    icon: "globe",
    short:
      "Audit de votre exposition en ligne, vérification des fuites de données et demandes de suppression, dans un cadre strictement défensif.",
    home: false,
    intro:
      "Une adresse électronique, un numéro de téléphone ou un nom suffisent parfois à reconstituer un profil détaillé. Nous réalisons un état des lieux de votre exposition publique à partir de sources ouvertes, puis nous proposons un plan de réduction de cette empreinte.",
    sections: [
      {
        title: "Prestations incluses",
        bullets: [
          "Recherche d'informations publiques vous concernant ou concernant votre organisation ;",
          "vérification de la présence de vos identifiants dans des jeux de données compromis ;",
          "identification des comptes anciens, doublons et traces oubliées ;",
          "demandes de suppression et de déréférencement, avec suivi ;",
          "recommandations de cloisonnement des identités et des adresses.",
        ],
      },
      {
        title: "Un usage strictement défensif",
        text: "Ces analyses sont menées uniquement sur vous-même, sur votre organisation ou sur une personne qui vous a donné mandat. Nous ne réalisons pas de surveillance de tiers sans base légale.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "Dirigeants, personnalités exposées, particuliers, entreprises.",
      },
      { label: "Délai", value: "5 à 10 jours ouvrés." },
      {
        label: "Prérequis",
        value: "Mandat écrit et périmètre de recherche défini.",
      },
    ],
    meta: {
      delay: "5 à 10 jours ouvrés",
      note: "Plan de réduction d'exposition",
    },
  },
  {
    id: "formation",
    title: "Sensibilisation et formation",
    subtitle: "Équipes, dirigeants, familles : adopter les bons réflexes.",
    icon: "book",
    short:
      "Ateliers de sensibilisation au phishing, à l'hygiène numérique et aux fraudes, adaptés au niveau réel des participants.",
    home: false,
    intro:
      "La majorité des incidents commence par un clic, un mot de passe réutilisé ou une demande urgente mal vérifiée. Une sensibilisation adaptée au niveau réel des participants réduit ce risque plus efficacement qu'un long document de politique interne.",
    sections: [
      {
        title: "Formats proposés",
        bullets: [
          "Atelier de deux heures sur les tentatives de phishing et d'ingénierie sociale ;",
          "exercice de faux courriel contrôlé, avec débriefing collectif et indicateurs de suivi ;",
          "module pratique sur les mots de passe, la double authentification et les sauvegardes ;",
          "session dédiée aux dirigeants : fraude au président, usurpation, voyage d'affaires ;",
          "atelier familial sur les usages numériques des adolescents et les réglages de protection.",
        ],
      },
      {
        title: "Supports remis",
        text: "Support de formation, aide-mémoire d'une page et recommandations personnalisées pour votre organisation. Les sessions peuvent être assurées à distance ou sur rendez-vous.",
      },
    ],
    aside: [
      {
        label: "Pour qui",
        value: "PME, associations, établissements, familles.",
      },
      { label: "Délai", value: "Planification sous 2 semaines." },
      {
        label: "Effectif",
        value: "Jusqu'à 15 participants par atelier.",
      },
    ],
    meta: {
      delay: "À distance ou sur rendez-vous",
      note: "Supports remis aux participants",
    },
  },
];

const enServices: Service[] = [
  {
    id: "comptes",
    title: "Account and access recovery",
    subtitle: "Email, social media, business workspaces and online services.",
    icon: "key",
    short:
      "Regain control of a hijacked mailbox, social account or business workspace, secure access and assess the extent of the compromise.",
    home: true,
    intro:
      "A changed password, two-factor authentication enabled by a third party, a diverted recovery address: losing access to an account can paralyse an entire business. We analyse the available traces, identify the intrusion method and apply the recovery procedures suited to each platform.",
    sections: [
      {
        title: "In practice",
        bullets: [
          "Analysis of login logs and active sessions;",
          "identification of entry points and persistent access left by the attacker;",
          "support through recovery and identity verification procedures;",
          "removal of unauthorised access, resetting of secrets and enabling strong authentication;",
          "review of forwarding rules, connected third-party applications and backup addresses.",
        ],
      },
      {
        title: "What you get",
        text: "Access restored where the platform allows it, a hardened configuration and a report explaining the likely origin of the compromise. We state the limits clearly when recovery depends on a third party.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Individuals, freelancers, small businesses and SMEs.",
      },
      {
        label: "Timeframe",
        value: "24 to 72 hours depending on the platform and available evidence.",
      },
      {
        label: "Prerequisite",
        value: "Proof of account ownership and written authorisation.",
      },
    ],
    meta: {
      delay: "Response within 2 business hours",
      note: "Written authorisation required",
    },
  },
  {
    id: "investigation",
    title: "Digital investigation and evidence",
    subtitle:
      "Reconstruct the facts, document the traces, produce a usable case file.",
    icon: "search",
    short:
      "Reconstruct the facts from available logs, devices and communications, then produce a report usable by a lawyer, an insurer or the authorities.",
    home: true,
    intro:
      "When facing impersonation, a data leak, suspected internal compromise or fraud, memories and screenshots are not enough. We collect and organise technical material to establish a reliable timeline and separate facts from hypotheses.",
    sections: [
      {
        title: "Our approach",
        bullets: [
          "Scoping interview to define the facts and the media concerned;",
          "non-destructive collection of logs, metadata, emails and system traces;",
          "chronological analysis and correlation of sources;",
          "drafting of a factual report, with technical appendices and the limits of the analysis;",
          "oral debrief and support when the material is passed to a third party.",
        ],
      },
      {
        title: "A usable report",
        text: "The report is written to be understood by a non-specialist while remaining verifiable by an expert. It can be sent to your lawyer, insurer, management or the competent authorities.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Individuals, companies, associations and legal departments.",
      },
      {
        label: "Timeframe",
        value: "3 to 10 business days depending on the volume of data.",
      },
      {
        label: "Prerequisite",
        value: "Written authorisation and access to the media concerned.",
      },
    ],
    meta: {
      delay: "3 to 10 business days",
      note: "Written report and appendices",
    },
  },
  {
    id: "fraude",
    title: "Fraud, scams and fund tracing",
    subtitle:
      "Fake investments, phishing, fake support, transfers and crypto-assets.",
    icon: "wallet",
    short:
      "Analyse transactions, identify flows and build a technical case file. We do not promise miracle recovery: we document what can be documented, methodically.",
    home: true,
    intro:
      "Online scams often follow repetitive patterns: a credible platform, an attractive return, then a request for fees before any refund. We analyse the available material to qualify the mechanism, document the flows and prepare the useful steps.",
    sections: [
      {
        title: "What we analyse",
        bullets: [
          "Communications, emails, websites and contact details used by the perpetrators;",
          "bank statements and transactions, to identify the declared beneficiaries;",
          "crypto-asset transactions and blockchain addresses involved, within the limits of public information;",
          "consistency of the scenario and signs that the fraud was structured;",
          "preparation of a chronological case file for the bank, a lawyer or a complaint.",
        ],
      },
      {
        title: "Clear commitments",
        text: "We never guarantee the recovery of funds: it depends on banks, platforms and authorities. Our role is to document, guide and increase your chances of obtaining a useful response within the appropriate timeframes.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Victims of online fraud and investment scams.",
      },
      {
        label: "Timeframe",
        value: "3 to 15 days depending on the nature of the transactions.",
      },
      {
        label: "Important",
        value: "No recovery can be guaranteed.",
      },
    ],
    meta: {
      delay: "3 to 15 days",
      note: "No recovery promise",
      noteIcon: "alert",
    },
  },
  {
    id: "audit",
    title: "Security audit and penetration testing",
    subtitle:
      "Website, application, network, workstation and cloud configuration.",
    icon: "monitor",
    short:
      "Website, application, network or workstation: identify vulnerabilities before they are exploited and provide a prioritised remediation plan.",
    home: true,
    intro:
      "An audit identifies what an attacker could exploit before they do. We work within a scope defined in writing, with tests proportionate to your activity and without interrupting production.",
    sections: [
      {
        title: "Typical process",
        bullets: [
          "Scoping of the perimeter, test windows and rules of engagement;",
          "information gathering and mapping of exposed services;",
          "vulnerability testing and controlled exploitation of confirmed flaws;",
          "review of configurations, access and backups;",
          "report prioritised by severity, with evidence and remediation recommendations.",
        ],
      },
      {
        title: "After the audit",
        text: "We remain available to validate fixes, answer your providers' questions and plan a retest. An online debrief is always offered.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "SMEs, software publishers, e-commerce, associations, local authorities.",
      },
      { label: "Timeframe", value: "1 to 3 weeks depending on the scope." },
      {
        label: "Prerequisite",
        value: "Contract and written authorisation from the system owner.",
      },
    ],
    meta: {
      delay: "1 to 3 weeks",
      note: "Prioritised report and debrief",
    },
  },
  {
    id: "appareils",
    title: "Device and data hardening",
    subtitle: "Computers, smartphones, online accounts and backups.",
    icon: "lock",
    short:
      "Spyware detection, cleaning, access hardening, backups and strong authentication. A lasting fix, not a quick repair.",
    home: true,
    intro:
      "A device that heats up, drains unusually or shows unexpected activity is not necessarily being spied on. Conversely, surveillance software can remain completely invisible. We carry out a methodical analysis before drawing any conclusion.",
    sections: [
      {
        title: "Diagnostic and restoration",
        bullets: [
          "Search for surveillance software, suspicious configuration profiles and hidden applications;",
          "analysis of outgoing connections and accounts linked to the device;",
          "cleaning or controlled reinstallation, with a prior backup of useful data;",
          "system hardening, updates and privacy settings;",
          "setup of backups, a password manager and two-factor authentication.",
        ],
      },
      {
        title: "Prevention",
        text: "We provide a configuration sheet suited to your use, so that essential settings remain in place after our work. For businesses, an internal procedure can be drafted.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Individuals, families, freelancers and small organisations.",
      },
      { label: "Timeframe", value: "1 to 3 business days." },
      {
        label: "Prerequisite",
        value: "Voluntary handover of the device and its passcodes.",
      },
    ],
    meta: {
      delay: "1 to 3 business days",
      note: "Configuration sheet provided",
    },
  },
  {
    id: "victimes",
    title: "Victim support",
    subtitle:
      "Identity theft, blackmail, harassment, fraud and reputational harm.",
    icon: "users",
    short:
      "Identity theft, blackmail, harassment or a scam: technical assistance, evidence preservation and referral to the competent professionals.",
    home: true,
    intro:
      "A digital attack is also a personal ordeal. Our role is to take the person out of the emergency, preserve the evidence and direct them to the right contacts: a lawyer, victim support associations, the authorities and the platforms concerned.",
    sections: [
      {
        title: "Our support",
        bullets: [
          "Assessment of the situation and immediate risks;",
          "advice on preserving evidence, without manipulating the media;",
          "help drafting a factual account and a complaint;",
          "reports to the platforms and competent public schemes;",
          "coordination with your lawyer and follow-up until the situation is stabilised.",
        ],
      },
      {
        title: "A judgement-free hearing",
        text: "The situations we handle are varied and often intimate. Every exchange is confidential and conducted with the respect owed to the person, without minimising or dramatising the facts.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Individuals, families, employees and executives.",
      },
      {
        label: "Timeframe",
        value: "First conversation within 24 business hours.",
      },
      {
        label: "Additional",
        value: "Referral to a partner lawyer if necessary.",
      },
    ],
    meta: {
      delay: "First conversation within 24 h",
      note: "Enhanced confidentiality",
    },
  },
  {
    id: "osint",
    title: "Monitoring and digital footprint",
    subtitle: "What can be found about you, what has leaked, what should be removed.",
    icon: "globe",
    short:
      "Audit of your online exposure, checks for data leaks and removal requests, in a strictly defensive framework.",
    home: false,
    intro:
      "An email address, a phone number or a name is sometimes enough to reconstruct a detailed profile. We establish an overview of your public exposure from open sources, then propose a plan to reduce that footprint.",
    sections: [
      {
        title: "Included services",
        bullets: [
          "Search for public information about you or your organisation;",
          "verification of whether your credentials appear in compromised datasets;",
          "identification of old accounts, duplicates and forgotten traces;",
          "removal and de-indexing requests, with follow-up;",
          "recommendations for separating identities and addresses.",
        ],
      },
      {
        title: "Strictly defensive use",
        text: "These analyses are carried out only on yourself, your organisation or a person who has mandated you. We do not monitor third parties without a legal basis.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "Executives, exposed public figures, individuals and companies.",
      },
      { label: "Timeframe", value: "5 to 10 business days." },
      {
        label: "Prerequisite",
        value: "Written mandate and a defined research scope.",
      },
    ],
    meta: {
      delay: "5 to 10 business days",
      note: "Exposure reduction plan",
    },
  },
  {
    id: "formation",
    title: "Awareness and training",
    subtitle: "Teams, executives, families: adopting the right reflexes.",
    icon: "book",
    short:
      "Awareness workshops on phishing, digital hygiene and fraud, adapted to the participants' actual level.",
    home: false,
    intro:
      "Most incidents start with a click, a reused password or an urgent request that was not properly checked. Awareness adapted to the participants' actual level reduces that risk more effectively than a long internal policy document.",
    sections: [
      {
        title: "Formats offered",
        bullets: [
          "Two-hour workshop on phishing and social engineering attempts;",
          "controlled fake-email exercise, with a group debrief and monitoring indicators;",
          "practical module on passwords, two-factor authentication and backups;",
          "session for executives: CEO fraud, impersonation and business travel;",
          "family workshop on teenagers' digital habits and protection settings.",
        ],
      },
      {
        title: "Materials provided",
        text: "Training materials, a one-page reminder and customised recommendations for your organisation. Sessions can be delivered on site or remotely.",
      },
    ],
    aside: [
      {
        label: "Who it is for",
        value: "SMEs, associations, institutions and families.",
      },
      { label: "Timeframe", value: "Scheduling within 2 weeks." },
      {
        label: "Group size",
        value: "Up to 15 participants per workshop.",
      },
    ],
    meta: {
      delay: "Remote or by appointment",
      note: "Materials provided to participants",
    },
  },
];

const servicesByLocale: Record<Locale, Service[]> = {
  fr: frServices,
  en: enServices,
};

export function getServices(locale: Locale): Service[] {
  return servicesByLocale[locale];
}

export function getHomeServices(locale: Locale): Service[] {
  return servicesByLocale[locale].filter((service) => service.home);
}
