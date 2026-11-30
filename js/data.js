/* ============================================================
   FIELDWORK AFRICA — NIGERIA ONLINE PANEL PAGE
   Single source of truth for every figure shown on the page.
   Edit values here; the page renders them automatically.

   ⚠️  TODO(FWA): values marked "PLACEHOLDER" are realistic
   samples awaiting official Fieldwork Africa panel figures.
   Replace them and re-upload — no other file needs to change.
   ============================================================ */

window.FWA_DATA = {

  /* ---------- HERO / PANEL HEALTH COUNTERS ----------------- */
  /* ⚠️ PLACEHOLDER panel figures — awaiting official FWA data */
  panel: {
    size: 65000,                 // PLACEHOLDER — total active panelists
    activePct: 68,               // PLACEHOLDER — % active in last 90 days
    avgSurveysPerMonth: 6,       // PLACEHOLDER — avg surveys completed / panelist / month
    states: 37,                  // 36 states + FCT
    avgCompletionRate: 88,       // PLACEHOLDER — survey completion rate %
    doubleOptIn: true
  },

  /* ---------- COUNTRY FACTS (public sources) --------------- */
  country: {
    population: 232.7,           // million — FieldworkAfrica.com
    internetPenetration: 45.5,   // % — FieldworkAfrica.com
    socialMediaUsers: 16.2,      // % — FieldworkAfrica.com
    youthUnder25: 60,            // % — FieldworkAfrica.com
    medianAge: 18.1,             // years — UN Worldometers
    urbanShare: 53.9,            // % — World Bank 2023
    languages: "English, Hausa, Yoruba, Igbo",
    capital: "Abuja",
    keyCities: ["Lagos", "Abuja", "Kano", "Port Harcourt", "Ibadan", "Enugu", "Kaduna", "Benin City"],
    gdpNote: "Largest economy in West Africa"
  },

  /* ---------- PANEL DEMOGRAPHICS (charts) ------------------ */
  /* panel[] values are ⚠️ PLACEHOLDERS — census[] values are
     approximations of Nigeria's adult (18+) distribution derived
     from Worldometers age structure. Each array sums to 100.
     Replace panel[] with official FWA splits. */
  demographics: {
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

  /* ---------- TARGETING VARIABLES -------------------------- */
  targeting: [
    "Age", "Gender", "State & City", "Geopolitical Zone",
    "Urban / Rural", "Socio-economic Class", "Education",
    "Employment Status", "Household Income", "Marital Status",
    "Mobile Network Operator", "Banking & Fintech Usage"
  ],

  /* ---------- FAQ ------------------------------------------ */
  faq: [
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
      q: "Are surveys mobile-friendly and low-bandwidth ready?",
      a: "Yes. Nigeria is mobile-first, so our surveys are designed for smartphones, lower-end devices and unstable connections — lightweight, fast-loading questionnaires that work across all devices."
    },
    {
      q: "How fast can you field a study in Nigeria?",
      a: "Feasibility is confirmed before launch. Depending on audience, incidence rate and quotas, fieldwork typically runs from a few days for consumer studies to two weeks for niche or low-incidence targets."
    },
    {
      q: "How do panelists earn rewards?",
      a: "Panelists earn fair rewards for completed surveys — cash transfers, mobile airtime and vouchers where available. Membership is free, participation is always voluntary, and panelists can opt out at any time."
    },
    {
      q: "How is personal data protected?",
      a: "We follow ESOMAR guidelines and applicable data protection regulation (including the Nigeria Data Protection Act and GDPR principles for international clients). Responses are anonymised for research use and never used for selling or marketing."
    }
  ],

  /* ---------- LINKS (hard requirements) -------------------- */
  links: {
    joinPanel: "https://panel.fieldworkafrica.com/",           // ← ALL "Join the Panel" CTAs
    contact:   "https://www.fieldworkafrica.com/contact",
    mainSite:  "https://www.fieldworkafrica.com/",
    onlinePanelService: "https://www.fieldworkafrica.com/africa-panel-market-research-consumer-insights"
  },

  contact: {
    email: "mail@fieldworkafrica.com",
    phone: "+234 80 52 173740",
    office: "Lagos, Nigeria",
    tagline: "Cost · Quality · Speed"
  }
};
