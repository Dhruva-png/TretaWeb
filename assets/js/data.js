/* TretaWeb packages and prices. AED, excluding 5% VAT.
   Used by the build script (service pages, pricing page) and by the quote builder.
   unit  = "once" (one-time project fee) | "mo" (monthly fee)
   level = Essential | Business | Advanced
   Every price, feature and timeline here must be confirmed by TretaWeb before publishing.
*/
window.TRETA_PRICING = [
  {
    id: "web", service: "website-development-uae", name: "Website Development",
    note: "One-time build fee. Hosting and care are monthly and listed separately.",
    tiers: [
      {
        level: "Essential", name: "Launch Page", price: 999, unit: "once",
        blurb: "One page that explains the business and takes enquiries.",
        features: ["Single scrolling page", "Mobile-first design", "Contact form and WhatsApp button", "Google Maps and analytics", "1 revision round", "Live in about 5 working days"]
      },
      {
        level: "Business", name: "Startup Site", price: 2499, unit: "once", popular: true,
        blurb: "A full company website your team can update.",
        features: ["Up to 6 pages", "Content management system, edit without us", "Lead and booking forms", "On-page SEO and speed setup", "Arabic version available as an extra", "Live in about 2 weeks"]
      },
      {
        level: "Advanced", name: "Online Store", price: 4499, unit: "once",
        blurb: "An e-commerce store ready to sell across the UAE.",
        features: ["Shopify or WooCommerce", "Up to 100 products loaded", "Cards, Apple Pay, Tabby or Tamara", "Shipping and 5% VAT setup", "Order and cart emails", "Live in about 3 weeks"]
      }
    ]
  },
  {
    id: "care", service: "website-development-uae", name: "Website Care & Hosting",
    note: "Monthly. Hosting, updates, backups and small fixes after launch.",
    tiers: [
      {
        level: "Essential", name: "Care", price: 199, unit: "mo",
        blurb: "Hosting and the basics, handled.",
        features: ["Managed hosting", "SSL certificate and daily backups", "Core and plugin updates", "Uptime monitoring", "Email support"]
      },
      {
        level: "Business", name: "Care Plus", price: 399, unit: "mo", popular: true,
        blurb: "Your site, kept current.",
        features: ["Everything in Care", "3 hours of edits a month", "Security scans and firewall", "Speed optimisation", "WhatsApp support"]
      },
      {
        level: "Advanced", name: "Care Pro", price: 999, unit: "mo",
        blurb: "Close to an in-house developer.",
        features: ["Everything in Care Plus", "8 hours of edits a month", "UAE-region hosting", "Staging site", "Monthly performance report"]
      }
    ]
  },
  {
    id: "apps", service: "mobile-app-development-uae", name: "Mobile App Development",
    note: "One-time build fee. Store accounts, hosting and support are separate.",
    tiers: [
      {
        level: "Essential", name: "Lite", price: 14999, unit: "once",
        blurb: "Test the idea with real users.",
        features: ["iOS and Android from one codebase", "Up to 8 screens", "Sign-in and profiles", "Simple cloud backend", "App Store and Google Play submission", "About 5 to 6 weeks"]
      },
      {
        level: "Business", name: "MVP", price: 24999, unit: "once", popular: true,
        blurb: "A launch-ready first version.",
        features: ["Everything in Lite", "Up to 20 screens", "Payments and subscriptions", "Admin dashboard", "Push notifications, analytics and crash reports", "About 8 to 10 weeks"]
      },
      {
        level: "Advanced", name: "Scale", price: 59000, unit: "once",
        blurb: "Complex products, delivered in phases.",
        features: ["Custom design system", "Real-time features and integrations", "UAE Pass or KYC integration where required", "Automated tests and CI/CD", "Dedicated project manager and QA", "Phased delivery"]
      }
    ]
  },
  {
    id: "design", service: "branding-design-uae", name: "Branding & Design",
    note: "One-time fees. Print and media costs are not included.",
    tiers: [
      {
        level: "Essential", name: "Logo Starter", price: 799, unit: "once",
        blurb: "A clear mark to start with.",
        features: ["3 logo concepts", "2 revision rounds", "Colours and fonts", "English and Arabic lockup", "All file formats", "About 1 week"]
      },
      {
        level: "Business", name: "Brand Identity", price: 5999, unit: "once", popular: true,
        blurb: "A complete, consistent identity.",
        features: ["Logo system and variations", "Colour and type system", "Brand guidelines (PDF)", "Stationery templates", "Social media and ad templates", "About 3 weeks"]
      },
      {
        level: "Advanced", name: "Product UI/UX", price: 9999, unit: "once",
        blurb: "App and web screens, ready to build.",
        features: ["Up to 12 app or web screens", "User flows and wireframes", "Clickable Figma prototype", "Reusable design system", "Developer-ready handoff", "About 3 to 4 weeks"]
      }
    ]
  },
  {
    id: "managed", service: "managed-it-services-uae", name: "Managed IT Services",
    note: "Monthly, per company. Hardware and software licences are billed separately.",
    tiers: [
      {
        level: "Essential", name: "Startup Desk", price: 399, unit: "mo",
        blurb: "For teams of up to 5 people.",
        features: ["Remote help desk in business hours", "Microsoft 365 or Google Workspace admin", "Laptop setup and patching", "Antivirus on every device", "Onboarding and offboarding", "Up to 5 users"]
      },
      {
        level: "Business", name: "Team", price: 1199, unit: "mo", popular: true,
        blurb: "For teams of up to 15 people.",
        features: ["Everything in Startup Desk", "Device monitoring and alerts", "Daily cloud backups", "Email security and MFA", "1 on-site visit a month", "Up to 15 users"]
      },
      {
        level: "Advanced", name: "Secure", price: 2399, unit: "mo",
        blurb: "For teams of up to 25 people.",
        features: ["Everything in Team", "Managed endpoint protection (EDR)", "Threat alerts and response in support hours", "Security awareness training", "Quarterly IT roadmap", "Up to 25 users"]
      }
    ]
  },
  {
    id: "security", service: "cybersecurity-services-uae", name: "Cybersecurity",
    note: "One-time assessments. Fixes are quoted separately unless included.",
    tiers: [
      {
        level: "Essential", name: "Health Check", price: 1499, unit: "once",
        blurb: "Find the obvious gaps first.",
        features: ["External vulnerability scan", "Website and email (SPF, DKIM, DMARC) check", "Microsoft 365 or Google Workspace review", "Plain-English risk report", "Prioritised fix list", "Report in about 5 working days"]
      },
      {
        level: "Business", name: "Web App Pen Test", price: 7999, unit: "once", popular: true,
        blurb: "One web app or API, tested properly.",
        features: ["1 web app or API", "OWASP Top 10 coverage", "Manual and automated testing", "Executive and technical report", "Retest after fixes", "About 1 to 2 weeks"]
      },
      {
        level: "Advanced", name: "Full VAPT", price: 19999, unit: "once",
        blurb: "Internal, external and cloud.",
        features: ["Internal and external testing", "Up to 2 web apps or APIs", "Cloud and identity review", "Phishing simulation", "Remediation workshop", "Retest after fixes"]
      }
    ]
  },
  {
    id: "cloud", service: "cloud-solutions-uae", name: "Cloud Solutions",
    note: "Setup and migration are one-time. Cloud Ops is monthly. Cloud and licence costs are billed by the provider.",
    tiers: [
      {
        level: "Essential", name: "Workspace Setup", price: 999, unit: "once",
        blurb: "Company email and files, set up properly.",
        features: ["Microsoft 365 or Google Workspace", "Up to 10 users", "Domain email and MFA", "Shared drives and permissions", "Mailbox migration", "Live in 2 to 3 working days"]
      },
      {
        level: "Business", name: "Cloud Move", price: 7999, unit: "once", popular: true,
        blurb: "Move servers and apps to the cloud.",
        features: ["Up to 3 servers or apps", "AWS or Azure UAE regions", "Backups and monitoring from day one", "Cut-over with a rollback plan", "Right-sizing review", "About 2 to 3 weeks"]
      },
      {
        level: "Advanced", name: "Cloud Ops", price: 1999, unit: "mo",
        blurb: "We run your cloud each month.",
        features: ["Uptime and cost monitoring", "Up to 10 engineer hours a month", "CI/CD pipelines", "Monthly cost report", "Patch and backup management", "30 days' notice to cancel"]
      }
    ]
  },
  {
    id: "ai", service: "ai-business-automation-uae", name: "AI & Business Automation",
    note: "One-time build fees. Hosting and tool subscriptions are monthly.",
    tiers: [
      {
        level: "Essential", name: "Automation Sprint", price: 2999, unit: "once",
        blurb: "Take the copy-paste out of a workflow.",
        features: ["Up to 3 automated workflows", "Zapier, Make or n8n", "CRM, email and spreadsheets connected", "Error alerts and logging", "Team handover video", "About 2 weeks"]
      },
      {
        level: "Business", name: "WhatsApp AI Assistant", price: 3999, unit: "once", monthly: 199, popular: true,
        blurb: "Answers common questions at any hour.",
        features: ["Trained on your FAQs and documents", "WhatsApp and website chat", "Arabic and English", "Lead capture and hand-off to your team", "Monthly accuracy tuning", "Plus AED 199 a month for hosting"]
      },
      {
        level: "Advanced", name: "Custom AI Agent", price: 24999, unit: "once",
        blurb: "An AI agent for one core process.",
        features: ["Agent for one defined process", "Connects to your tools and data", "Guardrails and human approval", "Usage and cost dashboard", "Private deployment", "About 6 to 8 weeks"]
      }
    ]
  }
];

/* Optional extras: never preselected in the quote builder. */
window.TRETA_EXTRAS = [
  { id: "arabic", name: "Arabic version of the website", price: 699, unit: "once", needs: "web", note: "Adds a full Arabic version to a Business (Startup Site) website." },
  { id: "hours", name: "Ad-hoc changes, per hour", price: 199, unit: "once", note: "For small one-off changes outside a plan. Billed per hour used." }
];

/* Launch Kit: the entry-level bundle. [category id, tier name, months for monthly items] */
window.TRETA_KIT = {
  name: "Launch Kit",
  price: 3999,
  after: { name: "Care", price: 199 },
  items: [
    ["design", "Logo Starter"],
    ["web", "Startup Site"],
    ["cloud", "Workspace Setup"],
    ["care", "Care", 3]
  ]
};

/* Payment and quote terms shown on the pricing page and in the builder. */
window.TRETA_TERMS = {
  vat: "All prices are in UAE dirhams (AED) and exclude 5% VAT.",
  instalments: "Projects over AED 3,000 can be paid in 3 parts at 0% interest.",
  quote: "Online estimates are indicative. Your written quote confirms scope, timeline and price within 48 hours of a free call."
};

/* Client proof. The testimonials section stays hidden until this has real entries.
   Only add named feedback you have written permission to publish:
   { quote: "…", name: "Full Name", role: "Founder", company: "Company LLC" }
*/
window.TRETA_PROOF = [];
