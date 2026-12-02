/* TretaWeb pricing (AED, excluding 5% VAT). Startup-first.
   market     = typical 2026 UAE range [low, high] in AED, used for "% under"
   marketNote = text shown instead of the range when a clean range doesn't exist
   unit       = once | mo
   pillar     = 1..5 (Build, Brand, Run, Protect, Automate) -> Treta spectrum colour
*/
window.TRETA_PILLARS = [
  { n: 1, name: "Build", color: "#cf2a1e", ink: "#a8221a" },
  { n: 2, name: "Brand", color: "#e8772e", ink: "#b34a12" },
  { n: 3, name: "Run", color: "#e3b023", ink: "#8a6500" },
  { n: 4, name: "Protect", color: "#6aa31f", ink: "#4a7a10" },
  { n: 5, name: "Automate", color: "#1f7a3a", ink: "#1f7a3a" }
];

window.TRETA_PRICING = [
  {
    id: "web", pillar: 1, tab: "Websites", name: "Websites",
    line: "Fast, bilingual-ready sites on a CMS your team can run.",
    intro: "Fast sites that look established on day one. Arabic version available on every plan.",
    tiers: [
      {
        name: "Launch Page", price: 999, unit: "once", market: [1500, 4000],
        blurb: "One page. Live this week.",
        features: ["Single scrolling page", "Mobile-first design", "Contact form + WhatsApp button", "Google Maps & analytics", "1 revision round", "Live in ~5 days"]
      },
      {
        name: "Startup Site", price: 2499, unit: "once", market: [3500, 8000], popular: true,
        blurb: "Everything a young company needs.",
        features: ["Up to 6 pages", "Easy CMS, edit without us", "Lead & booking forms", "On-page SEO & speed setup", "Arabic version +AED 699", "Live in ~2 weeks"]
      },
      {
        name: "Online Store", price: 4499, unit: "once", market: [5500, 25000],
        blurb: "Sell online across the UAE.",
        features: ["Shopify or WooCommerce", "Up to 100 products loaded", "Cards, Apple Pay, Tabby/Tamara", "Shipping & 5% VAT setup", "Order & cart emails", "Live in ~3 weeks"]
      }
    ]
  },
  {
    id: "apps", pillar: 1, tab: "Mobile apps", name: "Mobile Apps",
    line: "iOS and Android from one codebase, from MVP to scale.",
    intro: "iOS and Android from one codebase. Build the smallest thing that proves the idea, then grow it.",
    tiers: [
      {
        name: "Lite", price: 14999, unit: "once", market: [25000, 40000],
        blurb: "Prove the idea with real users.",
        features: ["iOS + Android, one codebase", "Up to 8 screens", "Sign-in & profiles", "Simple cloud backend", "Store submission", "~5–6 weeks"]
      },
      {
        name: "MVP", price: 24999, unit: "once", market: [40000, 80000], popular: true,
        blurb: "Investor-ready, launch-ready.",
        features: ["Everything in Lite", "Up to 20 screens", "Payments & subscriptions", "Admin dashboard", "Push, analytics & crash reports", "~8–10 weeks"]
      },
      {
        name: "Scale", price: 59000, unit: "once", market: [80000, 200000],
        blurb: "Complex products, built to last.",
        features: ["Custom design system", "Real-time features & integrations", "UAE Pass / KYC ready", "Automated tests + CI/CD", "Dedicated PM & QA", "Phased delivery"]
      }
    ]
  },
  {
    id: "design", pillar: 2, tab: "Design", name: "Design & Branding",
    line: "Logos, brand systems and product UI that look established.",
    intro: "A brand and product that look the part, without agency-sized invoices.",
    tiers: [
      {
        name: "Logo Starter", price: 799, unit: "once", market: [1000, 5000],
        blurb: "A mark you'll be proud of.",
        features: ["3 logo concepts", "2 revision rounds", "Colours & fonts", "English + Arabic lockup", "All file formats", "~1 week"]
      },
      {
        name: "Brand Identity", price: 5999, unit: "once", market: [10000, 20000], popular: true,
        blurb: "A brand that looks the price.",
        features: ["Logo system + variations", "Full colour & type system", "Brand guidelines (PDF)", "Stationery & templates", "Social & ad templates", "~3 weeks"]
      },
      {
        name: "Product UI/UX", price: 9999, unit: "once", market: [18000, 55000], marketNote: "Global agency rates: AED 18k–55k",
        blurb: "Screens people love to use.",
        features: ["Up to 12 app/web screens", "User flows & wireframes", "Clickable Figma prototype", "Reusable design system", "Developer-ready handoff", "~3–4 weeks"]
      }
    ]
  },
  {
    id: "seo", pillar: 2, tab: "SEO & Growth", name: "SEO & Growth",
    line: "Rank on Google and show up in AI answers. Month to month.",
    intro: "Rank on Google and get cited in AI answers. No long contracts, reported in plain numbers.",
    tiers: [
      {
        name: "Local", price: 1199, unit: "mo", market: [1500, 5000],
        blurb: "Own your neighbourhood search.",
        features: ["Google Business Profile tuning", "Reviews & citations plan", "10 keywords tracked", "Monthly on-page fixes", "2 articles / month", "Monthly report"]
      },
      {
        name: "Growth", price: 3499, unit: "mo", market: [5000, 12000], popular: true,
        blurb: "Steady, compounding traffic.",
        features: ["Everything in Local", "30 keywords tracked", "4 articles / month (EN or AR)", "Technical SEO fixes", "Link-building outreach", "AI search (AEO) visibility"]
      },
      {
        name: "Authority", price: 7999, unit: "mo", market: [12000, 25000],
        blurb: "Lead your category in the GCC.",
        features: ["Everything in Growth", "75 keywords, EN + AR", "8 articles + 1 pillar page / mo", "Digital PR & premium links", "Conversion testing", "Dedicated strategist"]
      }
    ]
  },
  {
    id: "managed", pillar: 3, tab: "Managed IT", name: "Managed IT",
    line: "Help desk, laptops, email and backups for one flat monthly fee.",
    intro: "Your whole IT department for one flat monthly fee. No per-device surprises.",
    tiers: [
      {
        name: "Startup Desk", price: 399, unit: "mo", market: [499, 1499], marketNote: "Typical: AED 499/mo for 5 devices",
        blurb: "Up to 5 people.",
        features: ["Remote help desk, Sun–Thu", "Microsoft 365 / Google admin", "Laptop setup & patching", "Antivirus on every device", "Onboarding & offboarding", "Up to 5 users"]
      },
      {
        name: "Team", price: 1199, unit: "mo", market: [1499, 3000], popular: true,
        blurb: "Up to 15 people.",
        features: ["Everything in Startup Desk", "24/7 monitoring & alerts", "Daily cloud backups", "Email security & MFA", "1 on-site visit / month", "Up to 15 users"]
      },
      {
        name: "Secure", price: 2399, unit: "mo", market: [3000, 3000], marketNote: "Typical managed IT: from AED 3,000/mo",
        blurb: "Up to 25 people, locked down.",
        features: ["Everything in Team", "Managed EDR on all devices", "Threat detection & response", "Security awareness training", "Quarterly IT roadmap", "Up to 25 users"]
      }
    ]
  },
  {
    id: "care", pillar: 3, tab: "Care & Hosting", name: "Care & Hosting",
    line: "Hosting, updates, backups and fixes, so your site never breaks.",
    intro: "Hosting, updates, backups and small fixes, so your site never becomes a problem.",
    tiers: [
      {
        name: "Care", price: 199, unit: "mo", market: [350, 1500],
        blurb: "Keep the lights on.",
        features: ["Fast managed hosting", "SSL + daily backups", "Core & plugin updates", "Uptime monitoring", "Email support"]
      },
      {
        name: "Care Plus", price: 399, unit: "mo", market: [500, 1500], popular: true,
        blurb: "Your site, always improving.",
        features: ["Everything in Care", "3 hrs of edits / month", "Security scans & firewall", "Speed optimisation", "WhatsApp support"]
      },
      {
        name: "Care Pro", price: 999, unit: "mo", market: [1500, 4000],
        blurb: "Like an in-house developer.",
        features: ["Everything in Care Plus", "8 hrs of edits / month", "UAE-region hosting", "Staging site", "Monthly performance report"]
      }
    ]
  },
  {
    id: "security", pillar: 4, tab: "Cybersecurity", name: "Cybersecurity",
    line: "Health checks, pen tests and VAPT with plain-English reports.",
    intro: "Find the holes before someone else does. Plain-English reports and free retests.",
    tiers: [
      {
        name: "Health Check", price: 1499, unit: "once", marketNote: "Full UAE VAPT starts ~AED 9,000",
        blurb: "Find the obvious holes first.",
        features: ["External vulnerability scan", "Website & email (SPF/DMARC) check", "Microsoft 365 / Google review", "Plain-English risk report", "Prioritised fix list", "Delivered in 5 days"]
      },
      {
        name: "Web App Pen Test", price: 7999, unit: "once", market: [10000, 30000], popular: true,
        blurb: "Real attacker tactics, safely.",
        features: ["1 web app or API", "OWASP Top 10 coverage", "Manual + automated testing", "Executive & technical report", "Free retest after fixes", "1–2 weeks"]
      },
      {
        name: "Full VAPT", price: 19999, unit: "once", market: [35000, 75000], marketNote: "External perimeter alone: AED 35k–75k",
        blurb: "Inside, outside and in the cloud.",
        features: ["Internal + external testing", "Up to 2 web apps / APIs", "Cloud & identity review", "Phishing simulation", "Remediation workshop", "Retest + attestation letter"]
      }
    ]
  },
  {
    id: "cloud", pillar: 5, tab: "Cloud", name: "Cloud & Workspace",
    line: "Microsoft 365, Google Workspace, AWS and Azure set up right.",
    intro: "Email, files and servers set up properly from the start, in UAE cloud regions where it matters.",
    tiers: [
      {
        name: "Workspace Setup", price: 999, unit: "once", marketNote: "Licences extra: ~AED 23–85/user/mo",
        blurb: "Company email & files, done right.",
        features: ["Microsoft 365 or Google Workspace", "Up to 10 users", "Domain email + MFA", "Shared drives & permissions", "Mailbox migration", "Live in 2–3 days"]
      },
      {
        name: "Cloud Move", price: 7999, unit: "once", market: [11000, 29000], marketNote: "Global guides: ~AED 11k–29k per workload", popular: true,
        blurb: "Move servers off the cupboard.",
        features: ["Up to 3 servers or apps", "AWS or Azure UAE regions", "Backups & monitoring day one", "Cut-over with rollback plan", "Right-sizing review", "~2–3 weeks"]
      },
      {
        name: "Cloud Ops", price: 1999, unit: "mo", market: [3670, 5470], marketNote: "10 hrs at AED 370–550/hr elsewhere",
        blurb: "We run it. You grow.",
        features: ["24/7 uptime & cost monitoring", "Up to 10 engineer hours / mo", "CI/CD pipelines", "Monthly cost-savings report", "Patch & backup management", "Cancel anytime (30 days)"]
      }
    ]
  },
  {
    id: "ai", pillar: 5, tab: "AI & Automation", name: "AI & Automation",
    line: "WhatsApp assistants and automations that remove the busywork.",
    intro: "Put repetitive work on autopilot, in Arabic and English, with humans in the loop.",
    tiers: [
      {
        name: "Automation Sprint", price: 2999, unit: "once", marketNote: "Agencies: AED 11k+ for similar scope",
        blurb: "Kill the copy-paste.",
        features: ["Up to 3 automated workflows", "Zapier, Make or n8n", "CRM, email & sheets connected", "Error alerts & logging", "Team handover video", "~2 weeks"]
      },
      {
        name: "WhatsApp AI Assistant", price: 3999, unit: "once", monthly: 199, market: [6000, 15000], popular: true,
        blurb: "Answers customers 24/7.",
        features: ["Trained on your FAQs & docs", "WhatsApp + website chat", "Arabic & English", "Lead capture & human handoff", "Monthly accuracy tuning", "+ AED 199/mo hosting"]
      },
      {
        name: "Custom AI Agent", price: 24999, unit: "once", market: [35000, 180000],
        blurb: "AI that actually does the work.",
        features: ["Agent for one core process", "Connects to your tools & data", "Guardrails + human approval", "Usage & cost dashboard", "Private, secure deployment", "~6–8 weeks"]
      }
    ]
  }
];

/* Startup bundle */
window.TRETA_KIT = {
  name: "Launch Kit",
  price: 3999,
  items: [
    ["design", "Logo Starter"],
    ["web", "Startup Site"],
    ["cloud", "Workspace Setup"],
    ["care", "Care", 3]
  ]
};

/* Rows for the benchmark chart: [categoryId, tierName, label] */
window.TRETA_BENCH = [
  ["web", "Startup Site", "Startup website"],
  ["web", "Online Store", "Online store"],
  ["apps", "MVP", "Mobile app MVP"],
  ["design", "Brand Identity", "Brand identity"],
  ["managed", "Team", "Managed IT · 15 users / mo"],
  ["security", "Web App Pen Test", "Web app pen test"],
  ["ai", "WhatsApp AI Assistant", "WhatsApp AI assistant"],
  ["seo", "Growth", "SEO retainer / mo"]
];

window.TRETA_HOURLY = { price: 199 };

/* Client proof. The "Clients" section stays hidden until this has real entries.
   Only add genuine quotes you have permission to publish, e.g.:
   { quote: "Live in 9 days, and the WhatsApp bot answers half our enquiries.",
     name: "Full Name", role: "Founder", company: "Company LLC", result: "9 days to launch" }
*/
window.TRETA_PROOF = [];
