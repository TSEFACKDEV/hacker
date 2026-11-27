import type { Dictionary } from "./fr";

export const en: Dictionary = {
  meta: {
    description:
      "Cybersecurity firm: access recovery, digital investigation, fraud analysis, security audits and victim support. Documented, confidential engagements.",
    tagline: "Cybersecurity",
  },
  ui: {
    skip: "Skip to content",
    cta: "Request a diagnostic",
    language: "Language",
    otherLanguage: "Français",
    switchLanguage: "Switch to French",
    breadcrumb: "Breadcrumb",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    navAria: "Main navigation",
    more: "Learn more",
    rights: "All rights reserved.",
    legal: "Legal notice",
    privacy: "Privacy policy",
    footerAbout:
      "Cybersecurity and digital response firm. We help individuals and organisations regain control of their accounts, data and systems.",
    footerNavigation: "Navigation",
    footerServices: "Services",
    footerContact: "Contact",
    footerContactText:
      "Describe your situation through the form. Every request is read and handled individually.",
    footerContactCta: "Open the form",
    homeAria: "Engager Hacker, back to home",
  },
  home: {
    metaTitle: "Cybersecurity and digital response",
    metaDescription:
      "Cybersecurity firm: access recovery, digital investigation, fraud analysis, security audits and victim support. Documented, confidential engagements.",
    hero: {
      eyebrow: "Cybersecurity and digital response",
      title: "Take back control of your digital environment.",
      lead: "We support individuals, freelancers and organisations facing a compromised account, online fraud, a data leak or a security audit. Technical engagements conducted within a clear, confidential and documented framework.",
      primary: "Request a diagnostic",
      secondary: "Explore our services",
      note: "Initial assessment with no commitment.",
      imageAlt: "Cybersecurity analyst working in front of server racks",
      caption:
        "Incident analysis and infrastructure monitoring. Client identities are never disclosed.",
    },
    facts: [
      { value: "Written scope", label: "Scope and authorisation defined before any work" },
      { value: "Confidential", label: "Communications and case files protected by default" },
      { value: "Documented", label: "A report delivered at the end of every engagement" },
      { value: "Traceable", label: "Actions logged and evidence preserved" },
    ],
    services: {
      eyebrow: "Services",
      title: "Technical engagements, scoped and documented",
      lead: "Our engagements address situations that require real expertise: compromised access, fraud, digital evidence or a security flaw. Every case starts with an analysis and ends with a report you can understand.",
    },
    urgency: {
      eyebrow: "Urgent",
      title: "An ongoing situation will not wait.",
      text: "When an account has been hijacked, a device compromised or money just transferred, the first minutes often determine what can be recovered. Three reflexes limit the damage before we step in.",
      primary: "Describe the situation",
      secondary: "Read the procedure",
      note:
        "The contact form is the channel to use for every request. Set out the facts, dates and affected devices or accounts: we will come back to you with the first steps to take.",
      items: [
        {
          strong: "Do not pay any demand.",
          text: " A ransom or an advance payment never guarantees the return of access or funds, and often confirms to the attacker that they are dealing with a solvent target.",
        },
        {
          strong: "Do not delete anything.",
          text: " Messages, attachments, transactions and logs are often the main evidence. A dated screenshot is useful; deleting is not.",
        },
        {
          strong: "Do not reset the device.",
          text: " A factory reset destroys the traces needed for analysis and can make data loss worse. Put the device to sleep without switching it off.",
        },
      ],
    },
    method: {
      eyebrow: "Method",
      title: "A clear process, from first contact to final report",
      lead: "No improvised work and no blind commitment. At every stage, you know what is possible, what is not, and what it involves.",
      button: "Read our method",
      steps: [
        {
          index: "01",
          title: "First contact",
          text: "You describe the situation in a few lines. An expert calls you back to qualify the need and check the scope of the engagement.",
        },
        {
          index: "02",
          title: "Diagnostic",
          text: "Technical and legal feasibility assessment, identification of available evidence and estimate of the timeframe.",
        },
        {
          index: "03",
          title: "Authorisation and work",
          text: "A written letter of engagement sets out the scope and deliverables. No access is opened without your explicit consent.",
        },
        {
          index: "04",
          title: "Report and hardening",
          text: "A clear report, security actions and recommendations. We follow up until the situation is stabilised.",
        },
      ],
    },
    commitments: {
      eyebrow: "Our commitments",
      title: "Why entrust us with your case",
      lead: "A digital incident affects privacy, business activity and sometimes reputation. We handle every case with the same demand for discretion and rigour.",
      items: [
        {
          strong: "A strict legal framework.",
          text: " We only work on accounts, devices and systems you own or for which you hold written authorisation.",
        },
        {
          strong: "Confidentiality by default.",
          text: " Non-disclosure agreement, data minimisation and encrypted storage of case material.",
        },
        {
          strong: "Transparency.",
          text: " Diagnostic, feasibility and limits explained before any work. No surprises and no implicit commitment.",
        },
        {
          strong: "A report every time.",
          text: " Findings, actions taken, limits of the engagement and recommendations for what comes next.",
        },
        {
          strong: "External coordination.",
          text: " We work with your lawyer, accountant, insurer or the authorities when the case requires it.",
        },
      ],
      imageAlt: "Two consultants discussing in front of laptops",
      caption: "Every case is followed by a single point of contact, from diagnostic to closure.",
    },
    situations: {
      eyebrow: "Situations we handle",
      title: "Do any of these situations sound familiar?",
      text: "It is not always easy to name the problem. These common situations help us quickly identify the nature of the need and the right point of contact.",
      noticeTitle: "Unsure what the problem is?",
      noticeText:
        "A fifteen-minute conversation is usually enough to qualify the request. We tell you what to do next, even if we are not the most suitable organisation.",
      items: [
        { label: "Hacked email account", href: "/services#comptes" },
        { label: "Hijacked social media account", href: "/services#comptes" },
        { label: "Spied-on phone or computer", href: "/services#appareils" },
        { label: "Investment scam", href: "/services#fraude" },
        { label: "Blackmail over leaked data", href: "/services#victimes" },
        { label: "Identity theft", href: "/services#victimes" },
        { label: "Vulnerable website or application", href: "/services#audit" },
        { label: "Personal data leak", href: "/services#investigation" },
      ],
    },
    testimonials: {
      eyebrow: "Client feedback",
      title: "Cases handled with method",
      lead: "Anonymised testimonials, published with client consent. Detailed references are available on request, with the consent of the people concerned.",
      items: [
        {
          quote:
            "“We lost access to the management mailbox on a Friday evening. The diagnostic was completed in under an hour and access was restored the next day, with no interruption to operations.”",
          author: "IT manager",
          role: "Industrial SME, 120 employees",
        },
        {
          quote:
            "“The report allowed us to file a clear case with our bank and our lawyer. The process was rigorous from start to finish, without excessive promises.”",
          author: "Managing director",
          role: "Consulting firm",
        },
        {
          quote:
            "“The audit uncovered two critical flaws that our previous provider had missed. The remediation plan was prioritised, proportionate and realistic for our team.”",
          author: "Technical director",
          role: "Software publisher",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently asked questions",
      title: "Answers to the questions you may have",
      text: "You will find detailed answers and terms on the dedicated pages. If your situation does not match any of these questions, contact us directly.",
      button: "Read the full FAQ",
      items: [
        {
          question: "Do you work on other people’s accounts?",
          answer:
            "No. We only work on accounts you own, devices you possess, or as part of an engagement authorised in writing by the person responsible for the system concerned. This rule is non-negotiable.",
        },
        {
          question: "What is your response time?",
          answer:
            "The first response is provided as soon as possible. An emergency is handled as a priority when the necessary information is available. Complex investigations usually take from a few days to two weeks.",
        },
        {
          question: "How does an engagement work?",
          answer:
            "After an initial conversation, we check technical and legal feasibility. If the request falls within our framework, a written letter of engagement sets out the scope, deliverables and stages. No work starts without your agreement.",
        },
        {
          question: "Will my data and case remain confidential?",
          answer:
            "Yes. A non-disclosure agreement can be signed before any detailed discussion. Collected material is limited to what is strictly necessary, stored in encrypted form and deleted according to the agreed retention period.",
        },
      ],
    },
    cta: {
      title: "Describe your situation. We will tell you what is possible.",
      text: "A fifteen-minute conversation is enough to qualify the request, check the legal framework and tell you what to do next.",
      primary: "Contact us",
      secondary: "Discover the method",
    },
  },
  servicesPage: {
    metaTitle: "Services",
    metaDescription:
      "Access recovery, digital investigation, fraud analysis, security audits, device hardening, victim support, OSINT and training.",
    eyebrow: "Services",
    title: "Technical answers to real situations",
    lead: "Every engagement is preceded by a diagnostic and covered by written authorisation. We favour measurable, documented and lasting solutions over spectacular promises.",
    introTitle: "Eight areas of expertise",
    introText:
      "Our services cover emergencies, investigation, prevention and support. They are designed for individuals, freelancers, small businesses, SMEs and associations.",
    noticeTitle: "A prerequisite for every engagement",
    noticeText:
      "We only access accounts, devices or systems owned by the client, or for which the client holds written authorisation. This requirement protects our clients and guarantees the validity of the evidence produced.",
    tocTitle: "Contents",
    asideTitle: "Scope and terms",
    detailLabel: "View details",
    illustrationAlt: "Shield surrounded by network connections, a symbol of digital protection",
    ctaTitle: "Your need is not listed here?",
    ctaText:
      "Describe the situation to us. We will check whether it falls within our expertise and refer you to a suitable contact if it does not.",
    ctaPrimary: "Request a diagnostic",
    ctaSecondary: "Read the FAQ",
  },
  methodPage: {
    metaTitle: "Our method",
    metaDescription:
      "Diagnostic, written authorisation, engagement, report and follow-up: the Engager Hacker method, step by step.",
    eyebrow: "Our process",
    title: "A clear procedure, from first contact to follow-up",
    lead: "A successful digital engagement depends as much on scoping as on technical skill. We formalise every stage so you know what is being done, why and within what timeframe.",
    intro: {
      eyebrow: "First things first",
      title: "Understand the situation before acting",
      lead: "Many cases are made worse by a rushed response: resetting a device, deleting messages, replying to a scammer, installing an unmastered tool.",
      paragraphs: [
        "Our first task is therefore to listen, qualify the problem and check technical and legal feasibility. This stage determines what comes next: access recovery, evidence analysis, an audit or a simple referral to another professional.",
        "We decline cases that fall outside our legal framework or area of expertise. This rigour protects our clients and the value of the conclusions we produce.",
      ],
      imageAlt: "Empty meeting room with a large wooden table",
      caption: "Scoping interviews are held remotely, by appointment.",
    },
    steps: {
      eyebrow: "Process",
      title: "Six stages, with nothing left unclear",
      lead: "The process may vary depending on the case, but these six stages structure all of our engagements.",
      items: [
        {
          number: "Stage 01",
          title: "First conversation",
          text: "Fifteen to thirty minutes to set out the facts, identify the media concerned and check that you are indeed the holder of the access in question. This conversation is without commitment.",
        },
        {
          number: "Stage 02",
          title: "Diagnostic and feasibility",
          text: "We examine the available material, assess the technical options and check the legal conditions. You receive an honest opinion, including when recovery looks unlikely.",
        },
        {
          number: "Stage 03",
          title: "Authorisation and scoping",
          text: "A written letter of engagement sets out the scope, timeframe and deliverables. A written authorisation confirms your agreement. No work begins before both are in place.",
        },
        {
          number: "Stage 04",
          title: "Engagement",
          text: "Work is carried out within the agreed scope, with regular progress updates. Any unexpected difficulty is reported before it changes the terms of the engagement.",
        },
        {
          number: "Stage 05",
          title: "Report and debrief",
          text: "You receive a clear document: findings, actions taken, results obtained, limits and recommendations. An oral debrief can be arranged with your team or adviser.",
        },
        {
          number: "Stage 06",
          title: "Follow-up and hardening",
          text: "Security settings are checked after the engagement. Seven days of follow-up are included to answer questions and address any side effects.",
        },
      ],
    },
    values: {
      eyebrow: "Commitments",
      title: "Four rules that apply to every case",
      lead: "These commitments are not sales arguments: they determine the validity of our work and the protection of our clients.",
      items: [
        {
          title: "Confidentiality",
          text: "Non-disclosure agreement available before any detailed discussion. Data limited to what is necessary and stored in encrypted form.",
        },
        {
          title: "Transparency",
          text: "Diagnostic, feasibility and limits explained before work begins. No result is presented as certain.",
        },
        {
          title: "Legality",
          text: "Work only on systems you own or for which written authorisation exists.",
        },
        {
          title: "Traceability",
          text: "Operations log, controlled evidence retention and a dated report delivered at the end of the engagement.",
        },
      ],
    },
    delays: {
      eyebrow: "Timeframes",
      title: "Realistic indicative timeframes",
      lead: "Timeframes depend on the availability of evidence, the platforms involved and the level of urgency. They are confirmed during scoping.",
      caption: "Indicative timeframes observed, excluding exceptional cases.",
      headers: ["Service", "First response", "Response time", "Method"],
      rows: [
        ["First contact", "Within 48 hours", "Depending on complexity", "Contact form"],
        ["Digital emergency", "As soon as possible", "Priority handling", "Contact form"],
        ["Access recovery", "Within 48 hours", "24 to 72 hours", "Remote"],
        ["Device analysis", "Within 48 hours", "1 to 3 days", "Device drop-off"],
        ["Digital investigation", "Within 48 hours", "3 to 10 days", "Remote and on media"],
        ["Security audit", "Within 48 hours", "1 to 3 weeks", "Scope defined in writing"],
        ["Training", "Within 48 hours", "Tailored scheduling", "Remote"],
      ],
      fasterTitle: "What can speed up a case",
      fasterText:
        "A precise description of the facts, preservation of messages and transactions, access to the devices concerned and a single authorised contact person to approve each stage.",
      slowerTitle: "What can lengthen a timeframe",
      slowerText:
        "Dependence on a third-party platform, missing usable logs, the need to obtain identity documents or written authorisation, or coordination with a lawyer and the authorities.",
    },
    framework: {
      eyebrow: "Legal framework",
      title: "Scoped work, verifiable evidence",
      text: "Our engagements comply with the French Criminal Code, the General Data Protection Regulation and the ethical rules we impose on ourselves. Work begins only after a letter of engagement has been signed, setting out the scope and the authorisation given.",
      items: [
        "Letter of engagement and written authorisation before any technical operation.",
        "Log of actions taken and time-stamping of collected material.",
        "Deletion of data at the end of the agreed retention period.",
        "Professional liability insurance.",
      ],
      noticeTitle: "Unsure whether your request is lawful?",
      noticeText:
        "Tell us about it. We will explain what can be done lawfully and, where applicable, the procedure to follow with the competent authorities. See also the FAQ.",
      imageAlt: "Person writing a handwritten report at a table",
      caption: "Every engagement ends with a dated document delivered to the client.",
      faqLink: "FAQ",
    },
    cta: {
      title: "Ready to describe your situation?",
      text: "An initial conversation lets us check feasibility and define the scope suited to your needs.",
      primary: "Get in touch",
      secondary: "Read the FAQ",
    },
  },
  aboutPage: {
    metaTitle: "About",
    metaDescription:
      "Engager Hacker is an independent firm specialising in incident response, digital investigation and prevention.",
    eyebrow: "The firm",
    title: "Technical expertise, a commitment to clarity",
    lead: "Engager Hacker is an independent firm specialising in incident response, digital investigation and prevention. We work with individuals, freelancers and organisations facing sensitive situations.",
    mission: {
      eyebrow: "Our mission",
      title: "Making rarely explained technical skills accessible",
      lead: "Digital technology has created new ways of harming people and organisations. In these situations, the gap between what the public understands and what experts know is often immense.",
      paragraphs: [
        "Engager Hacker was founded to bridge that gap. We combine investigative methods, offensive security skills and knowledge of administrative and legal procedures to produce answers that are understandable, usable and lawful.",
        "We do not try to impress with technical jargon. Our job is to explain what happened, what can be done and what cannot, with the same rigour in all three cases.",
      ],
      imageAlt: "Network patch panels with connected cables",
      caption: "Our analyses cover individual devices as well as corporate infrastructure.",
    },
    approach: {
      eyebrow: "Our approach",
      title: "Three requirements guide every case",
      items: [
        {
          title: "Technical rigour",
          text: "Every conclusion is based on verifiable evidence. We clearly distinguish established facts, hypotheses and areas of uncertainty. No report promises more than the evidence allows.",
        },
        {
          title: "Legal framework",
          text: "Our work requires written authorisation and a defined scope. We decline engagements targeting a third party without a legal basis, whatever the reason given.",
        },
        {
          title: "Plain explanation",
          text: "A report is only valuable if it is understood. We explain mechanisms, risks and measures to take in clear language, without unnecessary jargon or dramatisation.",
        },
      ],
    },
    organisation: {
      eyebrow: "Organisation",
      title: "Three complementary teams",
      lead: "Depending on the case, several skills may be involved in the same engagement, with a single point of contact for the client.",
      poles: [
        {
          title: "Incident response",
          text: "Handling compromised access, infected devices and emergency situations. This team intervenes first to contain the incident and restore safe operation.",
          items: ["Compromise analysis", "Recovery and hardening", "Coordination with third parties"],
        },
        {
          title: "Investigation and evidence",
          text: "Reconstructing facts, analysing media and drafting reports for internal decisions, insurers or legal proceedings.",
          items: ["Non-destructive collection", "Timeline and correlation", "Report and appendices"],
        },
        {
          title: "Prevention and audit",
          text: "Assessing the security of systems, websites and practices, then supporting the implementation of measures proportionate to the activity.",
          items: ["Penetration testing", "Configuration review", "Team awareness"],
        },
      ],
      noticeTitle: "A partner network",
      noticeText: "When a case requires it, we work with lawyers, accountants, insurers and hosting providers. These introductions are proposed in the client’s interest, with no commission or conflict of interest.",
    },
    values: {
      eyebrow: "Our values",
      title: "What is not negotiable",
      items: [
        {
          title: "Discretion",
          text: "The situations we handle often involve private life. No information is shared with a third party without your consent, except where legally required.",
        },
        {
          title: "Honesty",
          text: "We say what is possible and what is not. A reasoned negative opinion is better than an engagement without results.",
        },
        {
          title: "Proportion",
          text: "The resources deployed remain proportionate to what is at stake. We avoid unnecessary services and disproportionate technology.",
        },
        {
          title: "Responsibility",
          text: "Our work must never create a new risk. We document our actions and take responsibility for their consequences.",
        },
      ],
    },
    ethics: {
      eyebrow: "Ethics",
      title: "Written rules, not just intentions",
      text: "Our work involves sensitive data and difficult human situations. We apply a formal ethical framework, provided to every client before an engagement begins.",
      items: [
        { strong: "Prior authorisation.", text: " No action on a system without a written mandate from its owner or legal representative." },
        { strong: "Minimisation.", text: " Only the data necessary for the engagement is collected and retained." },
        { strong: "Traceability.", text: " Technical operations are logged and evidence is retained under a defined procedure." },
        { strong: "Continuous training.", text: " Technical monitoring, updated methods and respect for industry best practice." },
        { strong: "Insurance.", text: " Professional liability insurance covering audit and investigation work." },
      ],
      imageAlt: "Laptop displaying a professional email inbox",
      caption: "Protecting professional and personal communications is at the heart of our work.",
    },
    cta: {
      title: "Want to know more before entrusting us with a case?",
      text: "We answer questions about our methods and legal framework. A first conversation commits you to nothing.",
      primary: "Contact us",
      secondary: "Read our method",
    },
  },
  faqPage: {
    metaTitle: "FAQ",
    metaDescription:
      "Answers to frequently asked questions about engagements, timeframes, the legal framework and confidentiality.",
    eyebrow: "Frequently asked questions",
    title: "The answers before you start",
    lead: "This page brings together the questions we receive most often. If you cannot find your answer, write to us: we reply personally, with no automated response.",
    groups: [
      {
        title: "Before contacting us",
        items: [
          {
            question: "My account has just been hacked. What should I do immediately?",
            answer:
              "Do not delete any messages and do not reset the device. If you still can, change the password from an uncompromised device and sign out active sessions. Note the facts, dates and contact details used by the attacker. Then contact us: we will tell you the steps suited to your situation.",
          },
          {
            question: "Can you help if I do not know what happened?",
            answer:
              "Yes. Part of our work is precisely to establish the facts. An initial conversation distinguishes a simple handling error, a real compromise or a hardware problem. This initial qualification carries no commitment.",
          },
          {
            question: "Do you work with individuals as well as businesses?",
            answer:
              "Yes. We work with individuals, freelancers, small businesses, SMEs, associations and internal teams of larger organisations. The scope and deliverables are adapted to each profile.",
          },
          {
            question: "Can engagements be carried out remotely?",
            answer:
              "Most of our services can be delivered remotely through secure channels. When physical access to a device or infrastructure is required, the arrangements are agreed with you during scoping.",
          },
        ],
      },
      {
        title: "Process and timeframes",
        items: [
          {
            question: "How does the first conversation work?",
            answer:
              "You describe the situation via the contact form. An expert comes back to you to clarify the facts, check that you hold the access concerned and determine whether an engagement is possible. This conversation lasts about thirty minutes and commits you to nothing.",
          },
          {
            question: "What are your response times?",
            answer:
              "The first response is provided as soon as possible. An emergency is handled as a priority when the necessary information is available. Investigations and audits generally take one to three weeks. The estimated timeframe is stated during scoping.",
          },
          {
            question: "How can I follow the progress of my case?",
            answer:
              "Every engagement is assigned to a single point of contact, reachable via the contact form. Progress reviews are arranged at key stages, and any unexpected difficulty is reported before it affects the timeframe or scope.",
          },
          {
            question: "What happens if recovery fails?",
            answer:
              "Some situations cannot be resolved, particularly when the platform concerned blocks the procedure or the evidence has been destroyed. We tell you as early as possible, together with the limits of the engagement and the remaining options.",
          },
        ],
      },
      {
        title: "Legal framework and confidentiality",
        items: [
          {
            question: "Is it legal to use your services?",
            answer:
              "Yes, within the framework we set: you must own the accounts and devices concerned, or hold written authorisation from the person responsible for the system. We never access a third party’s account, monitor someone without their knowledge or modify data that does not belong to you.",
          },
          {
            question: "Can you access someone else’s phone or account?",
            answer:
              "No, unless you are the legal owner or a court decision authorises it. Parental control exercised by a parent over a minor’s device falls under a separate framework, which we assess case by case.",
          },
          {
            question: "How do you protect my data?",
            answer:
              "A non-disclosure agreement can be signed before any detailed discussion. Data is limited to what is strictly necessary, stored in encrypted form and accessible only to those working on the engagement. It is deleted at the end of the agreed retention period, unless the law requires otherwise.",
          },
          {
            question: "Do you retain evidence and can you certify it?",
            answer:
              "Collected material is retained under a traceable procedure, for as long as the engagement requires. We can provide a statement of our findings and, if necessary, be heard by the authorities. We do not replace a court-appointed expert.",
          },
          {
            question: "Can I consult a lawyer at the same time?",
            answer:
              "It is recommended for cases likely to lead to legal proceedings. We can work with your lawyer and provide the relevant technical material, while respecting the confidentiality of exchanges.",
          },
        ],
      },
    ],
    noticeTitle: "A question that is not answered here?",
    noticeText:
      "Use the contact form. We reply personally to every request.",
    noticeFormLink: "contact form",
    cta: {
      title: "Need an opinion on your situation?",
      text: "An initial conversation without commitment lets you find out what is possible before any work begins.",
      primary: "Request a diagnostic",
      secondary: "View services",
    },
  },
  contactPage: {
    metaTitle: "Contact",
    metaDescription:
      "Describe your situation to Engager Hacker through the contact form. Initial assessment with no commitment.",
    eyebrow: "Get in touch",
    title: "Tell us about your situation",
    lead: "The more precise your message, the more useful our answer. Do not attach sensitive material at first: we will give you a secure channel if needed.",
    formTitle: "Contact form",
    formIntro: "Fields marked with an asterisk are required. Your information is used only to handle your request, in accordance with our privacy policy.",
    privacyLink: "privacy policy",
    emergencyTitle: "If you are in immediate danger",
    emergencyText: "In the event of a physical threat, ongoing blackmail or a life-threatening emergency, contact the emergency services first (17, 18 or 112). We do not replace the authorities.",
    channelTitle: "A single channel",
    channelText: "The contact form is the channel to use for every request. It lets us qualify the situation and reply in a structured way, without exposing your information on the site.",
    illustrationAlt: "Envelope protected by a shield, a symbol of confidential exchange",
    fasterTitle: "To speed things up",
    fasterItems: [
      "State the date and time of the events.",
      "Specify the accounts and devices concerned.",
      "Mention the steps already taken.",
      "Do not delete useful messages or files.",
    ],
    delayTitle: "Handling requests",
    delayText: "Every request is read and handled individually. If the situation is urgent, say so directly in the form: it will be examined as a priority.",
    avoid: {
      eyebrow: "Before writing to us",
      title: "What to avoid",
      lead: "When faced with an attack, instinctive reactions can complicate the response. These are the most common mistakes.",
      items: [
        { strong: "Replying to the attacker", text: " or negotiating with them directly." },
        { strong: "Paying a ransom or “release fee”", text: " promising the return of your data or funds." },
        { strong: "Reinstalling the system", text: " before any analysis, which destroys useful traces." },
        { strong: "Sharing your passwords", text: " by email or messaging, even with a provider." },
        { strong: "Waiting several days", text: " before reporting a fraudulent transfer: bank recall deadlines are short." },
      ],
    },
    cta: {
      title: "Still unsure about the process?",
      text: "Read our method and FAQ. A fifteen-minute conversation is often enough to see things more clearly.",
      primary: "Our method",
      secondary: "Read the FAQ",
    },
  },
  form: {
    name: "Full name",
    email: "Email address",
    subject: "Subject of the request",
    subjectPlaceholder: "Select a subject",
    subjects: [
      "Account access recovery",
      "Compromised or spied-on device",
      "Fraud, scam or suspicious transfer",
      "Digital investigation",
      "Security audit",
      "Victim support",
      "Training or awareness",
      "Other request",
    ],
    message: "Description of the situation",
    messagePlaceholder:
      "Observed facts, date, accounts or devices concerned, steps already taken. Do not share passwords in this form.",
    messageHint: "Never send a password, verification code or full banking details.",
    consent: "I agree that my information may be processed to respond to my request, in accordance with the",
    urgente: "This request is urgent and requires a priority response.",
    yes: "Yes",
    no: "No",
    submit: "Send my request",
    sending: "Sending…",
    validationError: "Please complete every required field before sending.",
    success:
      "Your request has been sent. We will reply as soon as possible to the address provided.",
    error:
      "The message could not be sent. Check your connection and try again. If the problem persists, wait a few minutes before retrying.",
    labels: {
      name: "Name",
      email: "Email",
      subject: "Subject",
      urgent: "Urgent request",
      description: "Description of the situation",
      mailSubject: "[Diagnostic request]",
    },
  },
  legalPage: {
    metaTitle: "Legal notice",
    metaDescription: "Legal information about the publisher and hosting provider of the Engager Hacker website.",
    eyebrow: "Legal information",
    title: "Legal notice",
    updated: "Last updated: 25 November 2026.",
    sections: [
      {
        heading: "Website publisher",
        paragraphs: [
          "This website is published by Engager Hacker, a simplified joint-stock company (SAS) with capital of €20,000, registered with the trade and companies register.",
        ],
        list: [
          "RCS: 000 000 000;",
          "SIRET: 000 000 000 00000;",
          "Intra-community VAT number: FR 00 000000000;",
          "Publication director: the company’s legal representative;",
          "Contact: via the contact form on the website.",
        ],
      },
      {
        heading: "Hosting",
        paragraphs: [
          "The website is hosted by OVHcloud SAS, France. Website: www.ovhcloud.com.",
        ],
      },
      {
        heading: "Activity and legal framework",
        paragraphs: [
          "Engager Hacker provides consulting, technical assistance, audit and investigation services in information security. All work is carried out in compliance with French law, on systems owned by the client or for which the client holds written authorisation.",
          "We refuse any request to access a third party’s account, device or data without authorisation, to monitor someone without their knowledge or to modify information belonging to a third party. Our services do not constitute legal advice or a judicial expert assessment.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this website (text, graphic elements, logo, structure, layout) is protected by intellectual property law. Any reproduction, representation, adaptation or exploitation, in whole or in part, without prior written permission is prohibited.",
          "The photographs used come from the Unsplash library and are subject to the Unsplash licence. They do not necessarily represent the company’s premises, staff or clients.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "The information published on this website is provided for information purposes only. It does not constitute a contractual commitment and cannot replace an individual assessment. Indicated timeframes are indicative and confirmed during scoping.",
          "Engager Hacker cannot be held liable for direct or indirect damage resulting from use of the website or inability to access it, including during maintenance or technical incidents.",
        ],
      },
      {
        heading: "Hyperlinks",
        paragraphs: [
          "The website may contain links to external resources. We have no control over their content and accept no liability for them. Creating a link to this website requires our prior consent.",
        ],
      },
      {
        heading: "Personal data and cookies",
        paragraphs: [
          "The processing of personal data is described in the privacy policy. The website does not use advertising cookies or third-party analytics tools.",
        ],
      },
      {
        heading: "Consumer mediation",
        paragraphs: [
          "In accordance with Articles L. 611-1 et seq. of the French Consumer Code, consumer clients may use a consumer mediator if a dispute is not resolved by a prior written complaint to customer service. The competent mediator’s contact details are provided on request and appear in the contractual documents.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "This website and the relationships it creates are governed by French law. Failing an amicable resolution, the competent courts shall have jurisdiction, subject to the rules applicable to consumers.",
        ],
      },
    ],
    noticeTitle: "A question about this notice?",
    noticeText: "Use the contact form. We reply to every request.",
  },
  privacyPage: {
    metaTitle: "Privacy policy",
    metaDescription: "Engager Hacker privacy policy: data collected, purposes, retention periods, security and rights.",
    eyebrow: "Your data",
    title: "Privacy policy",
    updated: "Last updated: 25 November 2026.",
    intro:
      "Data protection is at the heart of our work. This policy explains what data we collect, why, how long we keep it and how to exercise your rights. It applies to the engager-hacker.fr website and to exchanges before an engagement.",
    sections: [
      {
        heading: "Data controller",
        paragraphs: [
          "The data controller is Engager Hacker, a SAS with capital of €20,000.",
          "For any question about your data, use the contact form.",
        ],
      },
      {
        heading: "Data collected",
        list: [
          "Identification and contact data: name, email address;",
          "Content of your request: description of the situation, subject, information you choose to provide;",
          "Engagement data: supporting documents, technical material, correspondence and deliverables;",
          "Technical connection data: IP address, date and time, browser type, server logs.",
        ],
        paragraphs: [
          "The contact form is routed through the FormSubmit technical service, which forwards your message to our receiving address. No data entered is stored on the website itself. FormSubmit acts as a technical processor and uses your data only to deliver the message.",
        ],
      },
      {
        heading: "Purposes and legal bases",
        list: [
          "Responding to your request — legal basis: your consent and our legitimate interest in handling incoming requests;",
          "Carrying out an engagement — legal basis: performance of the contract between us;",
          "Meeting our accounting and legal obligations — legal basis: legal obligation;",
          "Maintaining website security and preventing abuse — legal basis: legitimate interest;",
          "Sending you information about our services — only with your consent, revocable at any time.",
        ],
      },
      {
        heading: "Retention periods",
        list: [
          "Requests that did not lead to an engagement: 3 years from the last contact;",
          "Client cases: during the engagement, then 5 years from closure, for limitation purposes;",
          "Accounting documents and invoices: 10 years, in accordance with the French Commercial Code;",
          "Technical logs: 12 months maximum;",
          "Evidence collected during an engagement: period defined in the letter of engagement, then secure deletion.",
        ],
      },
      {
        heading: "Recipients",
        paragraphs: [
          "Your data is accessible only to team members handling your case and, where applicable, to our technical subcontractors (hosting, backup) bound by confidentiality and security obligations.",
          "It may be shared with your lawyer, insurer or the competent authorities with your consent or where required by law. We never sell or rent personal data.",
        ],
      },
      {
        heading: "Transfers outside the European Union",
        paragraphs: [
          "The website is hosted in the European Union. The contact form relies on FormSubmit to deliver messages; this provider may process data outside the European Union under the safeguards provided by the GDPR. No analytics or advertising tools are used.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We implement appropriate technical and organisational measures: encrypted communications, access control, case segregation, encrypted backups and secure deletion procedures. Team members are bound by confidentiality obligations.",
          "In the event of a data breach likely to create a high risk to your rights, we will inform you and make the required notifications to the CNIL.",
        ],
      },
      {
        heading: "Cookies and trackers",
        paragraphs: [
          "This website does not use advertising cookies, social media cookies or analytics tools. No consent is therefore required for browsing. The font is hosted locally and no request is sent to a third-party service.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You have the right to access, rectify, erase, restrict, object and port your data, as well as the right to withdraw consent at any time. To exercise these rights, use the contact form stating your request. Proof of identity may be requested if there is reasonable doubt about your identity.",
          "We respond within one month. If you believe your rights are not being respected, you can file a complaint with the CNIL, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, or online at www.cnil.fr.",
        ],
      },
      {
        heading: "Minors",
        paragraphs: [
          "Our services are intended for adults. For a minor under 15, a request must be made by the holder of parental authority, who consents to the processing of the necessary data.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "This policy may be updated to reflect changes in our practices or regulations. The date of the last update appears at the top of the page. Material changes are brought to the attention of affected clients.",
        ],
      },
    ],
    noticeTitle: "A question about your data?",
    noticeText: "Use the contact form. See also the legal notice.",
  },
  notFound: {
    eyebrow: "Error 404",
    title: "This page does not exist or has been moved",
    lead: "The link you followed does not lead to any page on this site. You can return to the home page, browse our services or contact us directly.",
    home: "Back to home",
    services: "View services",
    contact: "Contact us",
  },
};
