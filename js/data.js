/* ============================================================================
   FIELDWORK AFRICA — NIGERIA ONLINE PANEL
   Single source of truth for every figure shown on every page.
   Edit values here; all pages render them automatically.

   ⚠️  TODO(FWA): values marked "PLACEHOLDER" are realistic samples awaiting
   official Fieldwork Africa panel figures. Replace them — no other file needs
   to change (figures, tables, charts and counters all read from this file).
   ============================================================================ */

window.FWA_DATA = {

  /* ---------- PANEL FIGURES (⚠️ PLACEHOLDERS awaiting official data) ------ */
  panel: {
    size: 65000,                 // PLACEHOLDER — total verified panelists
    activePct: 68,               // PLACEHOLDER — % active in last 90 days
    avgSurveysPerMonth: 6,       // PLACEHOLDER — avg completed surveys / panelist / month
    states: 37,                  // 36 states + FCT
    avgCompletionRate: 88,       // PLACEHOLDER — avg survey completion rate %
    doubleOptIn: true
  },

  /* ---------- COMPANY FACTS (from fieldworkafrica.com) -------------------- */
  company: {
    years: 15,                   // years on the ground (fieldworkafrica.com)
    projects: 331,               // successful projects (fieldworkafrica.com)
    interviews: 450,             // respondent interviews, thousands — PLACEHOLDER format
    fieldExperts: 18,            // field experts (fieldworkafrica.com)
    countries: 54                // Africa-wide coverage
  },

  /* ---------- FIELDWORK TURNAROUND (⚠️ PLACEHOLDER) ----------------------- */
  fieldwork: {
    consumerDays: "3–5 days",    // PLACEHOLDER — standard consumer studies
    nicheDays: "7–14 days",      // PLACEHOLDER — low-incidence / niche targets
    b2bDays: "10–14 days",       // PLACEHOLDER — B2B & professional audiences
    feasibilityNote: "Feasibility, sample plan and timing are confirmed before every launch."
  },

  /* ---------- COUNTRY FACTS (public sources) ------------------------------- */
  country: {
    population: 232.7,           // million — FieldworkAfrica.com
    internetPenetration: 45.5,   // % — FieldworkAfrica.com
    socialMediaUsers: 16.2,      // % — FieldworkAfrica.com
    youthUnder25: 60,            // % — FieldworkAfrica.com
    medianAge: 18.1,             // years — UN Worldometers
    urbanShare: 53.9,            // % — World Bank 2023
    languages: "English (official), Hausa, Yoruba, Igbo",
    capital: "Abuja",
    keyCities: ["Lagos", "Abuja", "Kano", "Port Harcourt", "Ibadan", "Enugu", "Kaduna", "Benin City"],
    gdpNote: "Largest economy in West Africa"
  },

  /* ---------- PANEL DEMOGRAPHICS (charts & tables) -------------------------- */
  /* panel[] values are ⚠️ PLACEHOLDERS — census[] values approximate Nigeria's
     adult (18+) distribution derived from Worldometers age structure.
     Every array sums to 100. Replace panel[] with official FWA splits. */
  demographics: {
    medianAgePanel: 31,          // PLACEHOLDER — median age of panelists
    age: {
      labels: ["18–24", "25–34", "35–44", "45–54", "55+"],
      panel:  [26, 31, 22, 13, 8],          // ⚠️ PLACEHOLDER — sums to 100
      census: [21, 31, 21, 14, 13]          // adults 18+, Worldometers-derived
    },
    gender: {
      labels: ["Male", "Female"],
      panel:  [54, 46],                     // ⚠️ PLACEHOLDER
      census: [50.4, 49.6]
    },
    region: { /* Nigeria's 6 geopolitical zones */
      labels: ["South-West", "North-West", "North-Central", "South-South", "South-East", "North-East"],
      panel:  [34, 19, 17, 12, 11, 7],      // ⚠️ PLACEHOLDER
      census: [22, 27, 15, 12, 10, 14]
    },
    devices: {
      labels: ["Smartphone", "Desktop / Laptop", "Tablet"],
      values: [82, 13, 5]                   // ⚠️ PLACEHOLDER
    }
  },

  /* ---------- TARGETING VARIABLES ------------------------------------------- */
  targeting: [
    "Age", "Gender", "State & City", "Geopolitical Zone",
    "Urban / Rural", "Socio-economic Class", "Education",
    "Employment Status", "Household Income", "Marital Status",
    "Mobile Network Operator", "Banking & Fintech Usage"
  ],

  /* ---------- QUALITY ASSURANCE (client-facing checklist) -------------------- */
  quality: [
    { t: "Double opt-in on every member", d: "No panelist enters the sample without confirmed, verified consent." },
    { t: "Identity & device fingerprinting", d: "Duplicate devices, emulators and VPN anomalies are screened out." },
    { t: "Attention & speeder detection", d: "Straight-lining and sub-threshold completion times are flagged." },
    { t: "Geo-IP & phone verification", d: "Respondents are validated against their declared state and city." },
    { t: "Post-field data review", d: "Every dataset passes consistency checks before delivery." },
    { t: "ESOMAR-aligned incentives", d: "Fair rewards, never pre-paid — quality responses only are honoured." }
  ],

  /* ---------- FAQ ------------------------------------------------------------ */
  faqClients: [
    {
      q: "How large is the Fieldwork Africa online panel in Nigeria?",
      a: "Our Nigeria panel is a double opt-in community of consumers and professionals across all 36 states and the FCT, recruited through multiple channels and refreshed continuously. Current panel size and availability are shared in our panel book — request it from our team."
    },
    {
      q: "How are panelists recruited and verified?",
      a: "Panelists are recruited via web, mobile and face-to-face channels, then verified through double opt-in, profile validation and continuous behavioural quality checks. Sample sources are used strictly for market research, in line with ESOMAR professional guidelines."
    },
    {
      q: "How do you ensure data quality and prevent fraud?",
      a: "We apply multi-layer quality control: identity and device verification, IP and geo checks, attention and speeder detection, duplicate screening and post-survey data review. Low-quality or fraudulent responses are removed and never rewarded."
    },
    {
      q: "Can you reach niche or hard-to-reach audiences in Nigeria?",
      a: "Yes. Detailed profiling combined with project-level screening lets us reach B2B decision-makers, healthcare professionals, category users and low-incidence consumer segments. Where needed, we supplement the panel with in-market recruitment."
    },
    {
      q: "How fast can you field a study in Nigeria?",
      a: "Feasibility is confirmed before launch. Depending on audience, incidence rate and quotas, fieldwork typically runs from a few days for consumer studies to two weeks for niche or low-incidence targets."
    },
    {
      q: "Which targeting variables are available?",
      a: "Standard profiling covers age, gender, state and city, geopolitical zone, urban/rural location, socio-economic class, education, employment and household income — plus mobile network operator and banking/fintech usage. Custom profile questions can be added per study."
    },
    {
      q: "How is pricing structured?",
      a: "Pricing depends on audience, incidence rate, questionnaire length and sample size. You receive a transparent, line-itemed proposal — recruitment, incentives, fieldwork and data processing — with no hidden fees. Indicative rate cards are included in the panel book."
    },
    {
      q: "Why not just use social media or opt-in web sample?",
      a: "Social audiences are not research panels: they are unverified, unprofiled and demographically skewed. Our panel is double opt-in, deeply profiled and continuously quality-checked, so your quotas land on target and your data stands up to scrutiny."
    },
    {
      q: "What documentation do you provide for compliance or procurement?",
      a: "On request we provide sampling notes, methodology statements, ESOMAR-aligned quality documentation and data processing agreements compliant with the Nigeria Data Protection Act and GDPR principles — ready for procurement and legal review."
    }
  ],
  faqPanelists: [
    {
      q: "How do I join the panel?",
      a: "Membership is free. Register at panel.fieldworkafrica.com, confirm your email (double opt-in), and complete your profile so we can match you to relevant surveys."
    },
    {
      q: "How do panelists earn rewards?",
      a: "You earn fair rewards for every completed survey — cash transfers, mobile airtime and vouchers where available. Rewards are only paid on genuine, quality completions."
    },
    {
      q: "How often will I receive surveys?",
      a: "Active panelists typically receive several survey invitations per month. Frequency depends on your profile and the studies currently running in Nigeria."
    },
    {
      q: "Are surveys mobile-friendly?",
      a: "Yes. Our surveys are designed for smartphones and lower-end devices, and are lightweight enough to work well on unstable connections — Nigeria is mobile-first, and so are we."
    },
    {
      q: "How is my personal data protected?",
      a: "We follow ESOMAR guidelines and applicable data protection law (including the Nigeria Data Protection Act and GDPR principles for international clients). Your answers are anonymised for research use and never used for selling or marketing."
    },
    {
      q: "Can I leave the panel at any time?",
      a: "Yes. Membership is voluntary and you can opt out at any time — from any survey invitation, your panel account, or by contacting our team. Leaving the panel never affects your already-earned rewards."
    },
    {
      q: "Who can join the panel?",
      a: "Anyone living in Nigeria aged 18 or over with a smartphone or computer and internet access can register. We welcome members from every state, background and language group — the more representative the panel, the better the research."
    },
    {
      q: "How long does a survey take?",
      a: "Most surveys take between 5 and 15 minutes. The estimated completion time is always shown in the invitation before you start, and most surveys can be paused and resumed on your device."
    },
    {
      q: "What if I'm screened out of a survey?",
      a: "Some studies only need specific profiles, so short screening questions come first. If you don't qualify, you are moved straight on to the next available survey — you never spend long on a survey you cannot complete."
    }
  ],

  /* ---------- 54-COUNTRY AFRICA COVERAGE ------------------------------------- */
  /* Regions follow the African Union classification. Nigeria is the live,
     directly-operated panel featured on this site. */
  countries: [
    { code: "ng", name: "Nigeria",              region: "West",     featured: true },
    { code: "dz", name: "Algeria",              region: "North" },
    { code: "eg", name: "Egypt",                region: "North" },
    { code: "ly", name: "Libya",                region: "North" },
    { code: "ma", name: "Morocco",              region: "North" },
    { code: "tn", name: "Tunisia",              region: "North" },
    { code: "sd", name: "Sudan",                region: "North" },
    { code: "bj", name: "Benin",                region: "West" },
    { code: "bf", name: "Burkina Faso",         region: "West" },
    { code: "cv", name: "Cabo Verde",           region: "West" },
    { code: "ci", name: "Côte d'Ivoire",        region: "West" },
    { code: "gm", name: "Gambia",               region: "West" },
    { code: "gh", name: "Ghana",                region: "West" },
    { code: "gn", name: "Guinea",               region: "West" },
    { code: "gw", name: "Guinea-Bissau",        region: "West" },
    { code: "lr", name: "Liberia",              region: "West" },
    { code: "ml", name: "Mali",                 region: "West" },
    { code: "mr", name: "Mauritania",           region: "West" },
    { code: "ne", name: "Niger",                region: "West" },
    { code: "sn", name: "Senegal",              region: "West" },
    { code: "sl", name: "Sierra Leone",         region: "West" },
    { code: "tg", name: "Togo",                 region: "West" },
    { code: "ao", name: "Angola",               region: "Central" },
    { code: "bi", name: "Burundi",              region: "Central" },
    { code: "cm", name: "Cameroon",             region: "Central" },
    { code: "cf", name: "Central African Rep.", region: "Central" },
    { code: "td", name: "Chad",                 region: "Central" },
    { code: "cg", name: "Congo",                region: "Central" },
    { code: "cd", name: "DR Congo",             region: "Central" },
    { code: "gq", name: "Equatorial Guinea",    region: "Central" },
    { code: "ga", name: "Gabon",                region: "Central" },
    { code: "rw", name: "Rwanda",               region: "Central" },
    { code: "st", name: "São Tomé & Príncipe",  region: "Central" },
    { code: "km", name: "Comoros",              region: "East" },
    { code: "dj", name: "Djibouti",             region: "East" },
    { code: "er", name: "Eritrea",              region: "East" },
    { code: "et", name: "Ethiopia",             region: "East" },
    { code: "ke", name: "Kenya",                region: "East" },
    { code: "mg", name: "Madagascar",           region: "East" },
    { code: "mw", name: "Malawi",               region: "East" },
    { code: "mu", name: "Mauritius",            region: "East" },
    { code: "mz", name: "Mozambique",           region: "East" },
    { code: "sc", name: "Seychelles",           region: "East" },
    { code: "so", name: "Somalia",              region: "East" },
    { code: "ss", name: "South Sudan",          region: "East" },
    { code: "tz", name: "Tanzania",             region: "East" },
    { code: "ug", name: "Uganda",               region: "East" },
    { code: "bw", name: "Botswana",             region: "Southern" },
    { code: "sz", name: "Eswatini",             region: "Southern" },
    { code: "ls", name: "Lesotho",              region: "Southern" },
    { code: "na", name: "Namibia",              region: "Southern" },
    { code: "za", name: "South Africa",         region: "Southern" },
    { code: "zm", name: "Zambia",               region: "Southern" },
    { code: "zw", name: "Zimbabwe",             region: "Southern" }
  ],

  /* ---------- LINKS (hard requirements) --------------------------------------- */
  links: {
    joinPanel: "https://panel.fieldworkafrica.com/",           // ← ALL "Join the Panel" CTAs
    panelBook: "panel-book.html",
    contact:   "contact.html",
    contactMain: "https://www.fieldworkafrica.com/contact",
    mainSite:  "https://www.fieldworkafrica.com/",
    onlinePanelService: "https://www.fieldworkafrica.com/africa-panel-market-research-consumer-insights"
  },

  contact: {
    email: "mail@fieldworkafrica.com",
    phone: "+234 80 52 173740",
    phoneHref: "+2348052173740",
    office: "Lagos, Nigeria",
    tagline: "Cost · Quality · Speed"
  }
};
