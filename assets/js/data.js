/* TretaWeb pricing data (USD).
   market = typical 2026 range from public pricing guides:
   [low, high]  -> numeric range used for "x% under market"
   marketNote   -> shown instead when a clean range doesn't exist
   unit: once | mo | user | workload
*/
window.TRETA_PRICING = [
  {
    id: "web",
    tab: "Websites",
    name: "Web Design & Development",
    intro: "Fast, beautiful sites built to convert — on a CMS your team can actually use.",
    tiers: [
      {
        name: "Launch", price: 1190, unit: "once", market: [1500, 7000],
        blurb: "Get online fast, and look the part.",
        features: ["Up to 5 custom-designed pages", "Mobile-first, sub-2s load time", "Contact form + maps", "On-page SEO & analytics", "2 revision rounds", "Live in ~2 weeks"]
      },
      {
        name: "Business", price: 3490, unit: "once", market: [5000, 15000], popular: true,
        blurb: "A full site your team can run.",
        features: ["Up to 15 pages + blog", "Easy CMS: edit without us", "Booking, quote or lead forms", "Speed, SEO & schema markup", "Copy polish on key pages", "Live in ~4 weeks"]
      },
      {
        name: "Commerce", price: 3990, unit: "once", market: [5000, 15000],
        blurb: "Sell online from day one.",
        features: ["Shopify or WooCommerce build", "Up to 200 products imported", "Payments, shipping & tax", "Abandoned-cart & order emails", "Inventory + team training", "Live in ~5 weeks"]
      }
    ]
  },
  {
    id: "apps",
    tab: "Mobile apps",
    name: "Mobile Apps",
    intro: "iOS and Android from one codebase. Ship sooner, spend less, keep quality high.",
    tiers: [
      {
        name: "MVP", price: 7900, unit: "once", market: [10000, 40000],
        blurb: "Test your idea with real users.",
        features: ["iOS + Android, one codebase", "Up to 10 screens", "Sign-in, profiles & push", "Simple cloud backend", "App Store & Play submission", "~6–8 weeks"]
      },
      {
        name: "Launch", price: 15900, unit: "once", market: [20000, 60000], popular: true,
        blurb: "A polished app, ready to grow.",
        features: ["Everything in MVP", "Up to 25 screens", "Payments & subscriptions", "Admin dashboard", "Analytics & crash reporting", "~10–12 weeks"]
      },
      {
        name: "Scale", price: 39000, unit: "once", market: [50000, 120000],
        blurb: "Complex products, built to last.",
        features: ["Custom UX + design system", "Real-time features & integrations", "Offline mode, advanced security", "Automated tests + CI/CD", "Dedicated PM & QA", "Phased delivery"]
      }
    ]
  },
  {
    id: "managed",
    tab: "Managed IT",
    name: "Managed IT Support",
    intro: "Your whole IT department for a flat monthly fee per person. Minimum 5 users.",
    tiers: [
      {
        name: "Essentials", price: 79, unit: "user", market: [100, 125],
        blurb: "Reliable help in business hours.",
        features: ["Help desk, Mon–Fri 9–6", "Patch & update management", "Microsoft 365 / Google admin", "Antivirus on every device", "Asset inventory", "Min. 5 users"]
      },
      {
        name: "Business", price: 119, unit: "user", market: [150, 200], popular: true,
        blurb: "Always-on IT for growing teams.",
        features: ["Everything in Essentials", "24/7 monitoring & alerts", "15-min critical response", "Managed EDR + email security", "Daily cloud backups", "On/offboarding handled"]
      },
      {
        name: "Secure+", price: 179, unit: "user", market: [220, 350],
        blurb: "For regulated and high-risk teams.",
        features: ["Everything in Business", "24/7 SOC threat detection", "Compliance help: ISO 27001, SOC 2, GDPR", "Security awareness training", "Quarterly vCIO strategy", "Disaster-recovery testing"]
      }
    ]
  },
  {
    id: "security",
    tab: "Cybersecurity",
    name: "Cybersecurity",
    intro: "Find the holes before someone else does. Plain-English reports, free retests.",
    tiers: [
      {
        name: "Scan", price: 790, unit: "once", marketNote: "Scan tools alone: up to $5k/yr",
        blurb: "Find the obvious holes first.",
        features: ["External vulnerability scan", "Website & email security check", "Cloud config review (1 account)", "Plain-English risk report", "Prioritized fix list", "Delivered in 5 days"]
      },
      {
        name: "Pen Test", price: 2490, unit: "once", market: [3000, 6000], popular: true,
        blurb: "Real attacker tactics, safely.",
        features: ["External network pen test", "1 web app (OWASP Top 10)", "Manual + automated testing", "Executive & technical report", "Free retest after fixes", "1–2 weeks"]
      },
      {
        name: "Full Audit", price: 7900, unit: "once", market: [10000, 30000],
        blurb: "Inside, outside and in the cloud.",
        features: ["Internal + external pen test", "Up to 3 web apps / APIs", "Cloud & identity review", "Phishing simulation", "Remediation workshop", "Retest + attestation letter"]
      }
    ]
  },
  {
    id: "cloud",
    tab: "Cloud & DevOps",
    name: "Cloud & DevOps",
    intro: "AWS, Azure or Google Cloud: moved carefully, run cheaply, watched around the clock.",
    tiers: [
      {
        name: "Lift & Shift", price: 2400, unit: "workload", market: [3000, 8000],
        blurb: "Move one system, zero drama.",
        features: ["1 server or app migrated", "AWS, Azure or Google Cloud", "Backups & monitoring day one", "Cut-over with rollback plan", "Right-sizing review", "~1–2 weeks"]
      },
      {
        name: "Office to Cloud", price: 9900, unit: "once", market: [15000, 15000], marketNote: "~$15k typical for 5 servers", popular: true,
        blurb: "Your whole office, in the cloud.",
        features: ["Up to 5 servers / workloads", "Identity & single sign-on", "Network & security hardening", "File shares to SharePoint/Drive", "Staff training session", "~3–5 weeks"]
      },
      {
        name: "Cloud Ops", price: 990, unit: "mo", market: [1500, 2235], marketNote: "15 hrs at $100–$149/hr = $1.5k–$2.2k",
        blurb: "We run it. You grow.",
        features: ["24/7 uptime & cost monitoring", "Up to 15 engineer hours/mo", "CI/CD pipelines & IaC", "Monthly cost-savings report", "Patch & backup management", "Cancel anytime (30 days)"]
      }
    ]
  },
  {
    id: "ai",
    tab: "AI & Automation",
    name: "AI & Automation",
    intro: "Put the repetitive work on autopilot, with guardrails and humans in the loop.",
    tiers: [
      {
        name: "Automation Sprint", price: 1990, unit: "once", market: [3000, 15000],
        blurb: "Kill the busywork.",
        features: ["Up to 3 automated workflows", "Zapier, Make or n8n", "CRM, email & sheets connected", "Error alerts & logging", "Team handover video", "~2 weeks"]
      },
      {
        name: "AI Assistant", price: 2490, unit: "once", monthly: 49, marketNote: "SaaS bots $19–$400/mo + DIY setup", popular: true,
        blurb: "A 24/7 assistant that knows your business.",
        features: ["Trained on your site, docs & FAQs", "Website + WhatsApp chat", "Lead capture & human handoff", "Multilingual answers", "Monthly accuracy tuning", "+ $49/mo hosting & usage"]
      },
      {
        name: "Custom AI Agent", price: 12900, unit: "once", market: [20000, 60000],
        blurb: "AI that actually does the work.",
        features: ["Agent for one core process", "Connects to your tools & data", "Guardrails + human approval", "Usage & cost dashboard", "Private, secure deployment", "~6–8 weeks"]
      }
    ]
  },
  {
    id: "design",
    tab: "Design",
    name: "Design & Branding",
    intro: "Brands and interfaces that look expensive, without the expensive bit.",
    tiers: [
      {
        name: "Logo Starter", price: 390, unit: "once", market: [500, 3000],
        blurb: "A mark you'll be proud of.",
        features: ["3 logo concepts", "2 revision rounds", "Color palette & fonts", "All file formats", "Social media kit", "~1 week"]
      },
      {
        name: "Brand Identity", price: 2900, unit: "once", market: [5000, 20000], popular: true,
        blurb: "A brand that looks the price.",
        features: ["Logo system + variations", "Full color & type system", "Brand guidelines (PDF)", "Stationery & templates", "Social & ad templates", "~3–4 weeks"]
      },
      {
        name: "Product UI/UX", price: 3900, unit: "once", market: [5000, 15000],
        blurb: "Screens people love to use.",
        features: ["Up to 10 app/web screens", "User flows & wireframes", "Clickable Figma prototype", "Reusable design system", "Developer-ready handoff", "~3–4 weeks"]
      }
    ]
  },
  {
    id: "seo",
    tab: "SEO & Growth",
    name: "SEO & Growth",
    intro: "Rank on Google and show up in AI answers. Month-to-month, reported in plain numbers.",
    tiers: [
      {
        name: "Local", price: 690, unit: "mo", market: [1000, 2500],
        blurb: "Own your local search.",
        features: ["Google Business Profile tuning", "Citations & reviews plan", "10 keywords tracked", "Monthly on-page fixes", "2 blog posts / month", "Monthly report"]
      },
      {
        name: "Growth", price: 1290, unit: "mo", market: [1500, 5000], popular: true,
        blurb: "Steady, compounding traffic.",
        features: ["Everything in Local", "30 keywords tracked", "4 expert articles / month", "Technical SEO fixes", "Link-building outreach", "AI search (AEO) visibility"]
      },
      {
        name: "Authority", price: 2290, unit: "mo", market: [3209, 3209], marketNote: "Avg. agency retainer: $3,209/mo",
        blurb: "Lead your whole category.",
        features: ["Everything in Growth", "75 keywords tracked", "8 articles + 1 pillar page / mo", "Digital PR & premium links", "Conversion testing", "Dedicated strategist"]
      }
    ]
  },
  {
    id: "care",
    tab: "Care & Hosting",
    name: "Care & Hosting",
    intro: "Hosting, updates, backups and fixes, so your site never becomes a problem.",
    tiers: [
      {
        name: "Care", price: 39, unit: "mo", market: [50, 500],
        blurb: "Keep the lights on.",
        features: ["Fast managed hosting", "SSL + daily backups", "Core & plugin updates", "Uptime monitoring", "Email support"]
      },
      {
        name: "Care Plus", price: 99, unit: "mo", market: [50, 500], popular: true,
        blurb: "Your site, always improving.",
        features: ["Everything in Care", "2 hrs of edits / month", "Security scans & firewall", "Speed optimization", "Priority support"]
      },
      {
        name: "Care Pro", price: 249, unit: "mo", market: [50, 500],
        blurb: "Like having an in-house dev.",
        features: ["Everything in Care Plus", "6 hrs of edits / month", "Monthly performance report", "Staging site", "Same-day turnaround"]
      }
    ]
  }
];

/* Rows for the "where we sit" benchmark chart: [categoryId, tierName, label] */
window.TRETA_BENCH = [
  ["web", "Business", "Business website"],
  ["web", "Commerce", "Online store"],
  ["apps", "MVP", "Mobile app MVP"],
  ["managed", "Business", "Managed IT · per user/mo"],
  ["security", "Pen Test", "External pen test"],
  ["design", "Brand Identity", "Brand identity"],
  ["ai", "Custom AI Agent", "Custom AI agent"],
  ["seo", "Growth", "SEO retainer · per month"]
];

window.TRETA_HOURLY = { price: 65, market: [100, 149] };
