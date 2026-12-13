/* The seven service pages. Every page uses the same 8-part template (see build.mjs).
   pricing: ids from assets/js/data.js shown in the Packages section.
   Only list what TretaWeb actually delivers. */

export const SERVICES = [
  {
    id: "web", slug: "website-development-uae", icon: "web",
    name: "Website Development", short: "Business sites, online stores, landing pages",
    outcome: "A professional website that explains your business, builds confidence and turns visitors into enquiries or online sales.",
    title: "Website Development Company in the UAE | TretaWeb",
    description: "Business websites, online stores and landing pages for UAE companies. Published prices from AED 999, a CMS your team can update, and Arabic on request.",
    h1: "Website development for UAE businesses",
    lead: "A professional website that explains your business, builds confidence and turns visitors into enquiries or online sales. Built mobile-first, on a system your team can update.",
    timeline: "About 5 working days to 3 weeks",
    pricing: ["web", "care"],
    problem: [
      "You're launching and need a credible site before the first sales conversations.",
      "Your current site is slow, dated or hard to use on a phone.",
      "Only one person, or one freelancer, can make changes, so updates wait for weeks.",
      "You want to sell online but aren't sure which platform, payments or VAT setup you need."
    ],
    deliver: [
      ["Business websites", ["Company sites of up to 6 pages, with more on request", "Mobile-first design in your brand", "A content management system your team can edit", "Contact, lead and booking forms, plus a WhatsApp button"]],
      ["E-commerce websites", ["Shopify or WooCommerce stores", "Up to 100 products loaded on the Online Store plan", "Cards, Apple Pay, and Tabby or Tamara instalments", "Shipping rules, 5% VAT and order emails set up"]],
      ["Landing pages", ["Single-page sites for a launch, campaign or event", "One clear call to action, a form and analytics", "Live in about 5 working days"]],
      ["Maintenance", ["Managed hosting, SSL certificate and daily backups", "Updates, uptime monitoring and security scans", "Monthly edit hours on Care Plus and Care Pro"]]
    ],
    benefits: [
      ["Trust at first glance", "A clear, modern site helps prospects take you seriously before the first call."],
      ["Enquiries that reach you", "Forms and WhatsApp buttons send enquiries straight to your team, not to a forgotten inbox."],
      ["Changes without waiting", "Edit text, images and pages yourself through the content management system."],
      ["A foundation for search", "On-page SEO and speed setup give Google what it needs to understand and list your pages."]
    ],
    process: [
      ["Discovery call", "We agree goals, pages, features and budget.", "Your goals, sites you like and any brand assets.", "Day 1"],
      ["Written quote", "Itemised scope, price and timeline. Work starts only after you approve it.", "Approval of the quote.", "Within 48 hours"],
      ["Design", "We design the key pages in your brand for your review.", "Text, images and logo, and feedback in the agreed review rounds.", "Week 1"],
      ["Build and review", "We build pages, forms and integrations on a private preview link.", "Review and sign-off on the preview.", "Weeks 1 to 3"],
      ["Launch", "We connect your domain, go live and hand over every login.", "Access to your domain.", "Launch day"],
      ["Support", "Bugs are fixed free for 30 days. An optional Care plan keeps the site updated.", "Nothing, unless you want changes.", "After launch"]
    ],
    timelineNote: "Typical timelines once we have your content: Launch Page about 5 working days, Startup Site about 2 weeks, Online Store about 3 weeks.",
    excludes: ["Domain registration fees (the domain is registered in your company's name)", "Copywriting and photography, unless quoted", "Paid themes, plugins and apps", "Shopify subscription and payment gateway fees", "Arabic version, unless added as an extra"],
    extras: [["Arabic version of a Startup Site", "AED 699 one-time"], ["Changes outside a Care plan", "AED 199 an hour, in 30-minute blocks"]],
    faqs: [
      ["How much does a website cost in the UAE?", "Our websites start at AED 999 for a one-page site, AED 2,499 for a company site of up to 6 pages and AED 4,499 for an online store. Prices exclude 5% VAT. Hosting and care are monthly, from AED 199."],
      ["Can my team update the website?", "Yes. The Startup Site and Online Store run on a content management system, and we show your team how to use it at handover."],
      ["Do you build Arabic websites?", "Yes. We can add a full Arabic version with a right-to-left layout. On the Startup Site it costs AED 699."],
      ["Who owns the website?", "You do. The domain, hosting account, website files and admin logins are set up in your company's name."],
      ["Is hosting included?", "Hosting is a monthly Care plan, from AED 199. If you'd rather host it yourself, we hand over everything you need."],
      ["How many revisions are included?", "The Launch Page includes 1 revision round. For larger sites, the number of rounds is stated in your written quote."]
    ],
    related: ["design", "cloud", "ai"],
    article: "business-website-cost-uae"
  },
  {
    id: "apps", slug: "mobile-app-development-uae", icon: "apps",
    name: "Mobile App Development", short: "iOS and Android, business and customer apps",
    outcome: "A fit-for-purpose app that supports a customer or business process.",
    title: "Mobile App Development in the UAE | iOS & Android | TretaWeb",
    description: "iOS and Android apps for UAE startups and businesses, built from one codebase. Lite apps from AED 14,999, MVPs from AED 24,999, with store submission included.",
    h1: "Mobile app development in the UAE",
    lead: "A fit-for-purpose iOS and Android app that supports a customer or business process. One codebase, built in stages, so you can launch sooner and grow it with real users.",
    timeline: "About 5 to 10 weeks for a first version",
    pricing: ["apps"],
    problem: [
      "You have an app idea and need a first version to test with real users or show investors.",
      "Customers keep asking for an app to book, order or track.",
      "Your team runs a process on paper, spreadsheets or WhatsApp that an app would handle better.",
      "An existing app is unstable, out of date or hard to change."
    ],
    deliver: [
      ["iOS and Android apps", ["One codebase for both platforms", "Sign-in, profiles and push notifications", "App Store and Google Play submission"]],
      ["Business apps", ["Internal tools for field teams, approvals and operations", "Admin dashboards to manage users and content", "Integrations with the systems you already use"]],
      ["Customer apps", ["Booking, ordering and account features", "Payments and subscriptions", "Analytics and crash reporting"]],
      ["App support", ["Bug fixes and operating system updates", "Store compliance updates", "New features in planned releases, quoted per release"]]
    ],
    benefits: [
      ["Launch sooner", "Start with the smallest version that proves the idea, then add features based on how people use it."],
      ["One build, two platforms", "A single codebase for iOS and Android keeps build and maintenance work down."],
      ["Fewer manual steps", "In-app forms, approvals and notifications replace paper, spreadsheets and chasing."],
      ["You own the product", "Source code, store accounts and the backend are in your company's name."]
    ],
    process: [
      ["Discovery call", "We map users, features and what the first version must do.", "Your idea, target users and any examples.", "Day 1"],
      ["Written quote", "A phased, itemised plan with price and timeline.", "Approval of the quote.", "Within 48 hours"],
      ["Design", "User flows and screens, ready for your review.", "Feedback and sign-off on the designs.", "Weeks 1 to 2"],
      ["Build and review", "We build in short cycles and share test builds as features land.", "Testing on your own phone and feedback.", "From week 2"],
      ["Store launch", "We prepare the listings and submit to both stores.", "Apple and Google developer accounts in your company's name.", "Final week"],
      ["Support", "Bugs are fixed free for 30 days. Ongoing support and new releases are quoted separately.", "A list of what you want next.", "After launch"]
    ],
    timelineNote: "Typical timelines from approved designs: Lite about 5 to 6 weeks, MVP about 8 to 10 weeks. Scale projects are delivered in phases.",
    excludes: ["Apple and Google developer account fees", "Cloud hosting and third-party service fees, such as SMS, maps or payment gateways", "Ongoing support after the 30-day warranty, unless quoted", "Copywriting and content"],
    extras: [["Monthly app support", "Quoted for your app"], ["Additional features", "Quoted per feature or release"]],
    faqs: [
      ["How much does an app cost in the UAE?", "Our apps start at AED 14,999 for a Lite version, AED 24,999 for an MVP and AED 59,000 for complex products. Prices exclude 5% VAT. Store fees and hosting are extra."],
      ["Do you build for iPhone and Android?", "Yes, from one codebase, so both versions launch together."],
      ["How long does an app take?", "About 5 to 6 weeks for a Lite app and 8 to 10 weeks for an MVP, from approved designs. Larger products are delivered in phases."],
      ["Will you publish the app to the stores?", "Yes. We prepare the listings and submit to the App Store and Google Play, using developer accounts in your company's name."],
      ["Who owns the code?", "You do. The source code and all accounts are handed over in your company's name."],
      ["Can the app use UAE Pass?", "UAE Pass or KYC integration is part of the Scale plan where your app needs it. It also depends on the provider's own approval process."]
    ],
    related: ["web", "design", "cloud"]
  },
  {
    id: "design", slug: "branding-design-uae", icon: "design",
    name: "Branding & Design", short: "Logos, brand guidelines, creatives, UI",
    outcome: "A consistent identity and usable design assets across digital and customer touchpoints.",
    title: "Branding Agency in Dubai | Logo & Brand Identity | TretaWeb",
    description: "Logo design, brand identity, guidelines and UI/UX for Dubai and UAE businesses. English and Arabic lockups. Logos from AED 799, full identities from AED 5,999.",
    h1: "Branding and design for Dubai businesses",
    lead: "A consistent identity and design assets you can use everywhere: your website, app, social media, documents and signage.",
    timeline: "About 1 to 4 weeks",
    pricing: ["design"],
    problem: [
      "You're launching and need a logo and look that make you appear established.",
      "Your brand looks different on the website, social media and invoices.",
      "Designers keep asking for logo files and fonts nobody can find.",
      "Your app or website works, but people find it confusing to use."
    ],
    deliver: [
      ["Logo and identity", ["Logo concepts and refinement", "English and Arabic logo lockups", "Colour palette and typography"]],
      ["Brand guidelines", ["A guidelines PDF covering logo use, colour and type", "Stationery and document templates"]],
      ["Marketing creatives", ["Social media templates", "Ad templates in the sizes you use"]],
      ["Digital design", ["App and website screens (UI/UX)", "User flows, wireframes and a clickable prototype", "A reusable design system and developer handoff"]]
    ],
    benefits: [
      ["Look established from day one", "A professional identity helps customers and investors take you seriously."],
      ["Consistent everywhere", "Guidelines and templates keep every touchpoint looking like the same company."],
      ["Faster marketing", "Ready-made templates mean your team isn't starting from a blank page."],
      ["Products people understand", "Clear screens and flows make an app or website easier to use."]
    ],
    process: [
      ["Discovery call", "We talk through your business, audience and the look you're after.", "A short brand questionnaire and examples you like.", "Day 1"],
      ["Written quote", "Itemised deliverables, price and timeline.", "Approval of the quote.", "Within 48 hours"],
      ["Concepts", "We present logo concepts or first screens.", "Your choice of direction.", "Week 1"],
      ["Refine", "We refine the chosen direction in the agreed revision rounds.", "Clear, combined feedback each round.", "Weeks 1 to 3"],
      ["Deliver", "Final files, guidelines and templates, organised and named.", "Final sign-off.", "Final week"],
      ["Support", "Need a new size or format later? Small requests are billed hourly.", "Nothing.", "After delivery"]
    ],
    timelineNote: "Typical timelines: Logo Starter about 1 week, Brand Identity about 3 weeks, Product UI/UX about 3 to 4 weeks.",
    excludes: ["Printing and production", "Licences for paid typefaces, if you choose one", "Trademark registration", "Photography and illustration, unless quoted"],
    extras: [["Extra logo concepts or revision rounds", "Quoted on request"], ["Print design, such as business cards or signage", "Quoted on request"]],
    faqs: [
      ["How much does a logo or brand identity cost?", "A Logo Starter is AED 799, a full Brand Identity is AED 5,999 and Product UI/UX design starts at AED 9,999. Prices exclude 5% VAT."],
      ["Do you design Arabic logos?", "Yes. The Logo Starter includes English and Arabic lockups of your logo."],
      ["What files do I receive?", "All standard formats for print and screen, including vector files, along with your colour and font details."],
      ["Who owns the final design?", "Once the project is paid, the final designs and source files are yours."],
      ["Do you register trademarks?", "No. Trademark registration isn't included. We recommend a trademark search before you settle on a name."]
    ],
    related: ["web", "apps", "ai"]
  },
  {
    id: "managed", slug: "managed-it-services-uae", icon: "managed",
    name: "Managed IT Services", short: "Help desk, devices, networks, maintenance",
    outcome: "Reliable day-to-day technology support and fewer avoidable interruptions.",
    title: "Managed IT Services in the UAE | IT Support for SMEs | TretaWeb",
    description: "Managed IT for UAE startups and SMEs: help desk, Microsoft 365 or Google admin, device setup, backups and security. Flat monthly plans from AED 399.",
    h1: "Managed IT services in the UAE",
    lead: "Reliable day-to-day technology support for your team, with fewer avoidable interruptions. One flat monthly fee covers your help desk, devices, accounts and backups.",
    timeline: "Onboarding in about 1 to 2 weeks",
    pricing: ["managed"],
    problem: [
      "Laptop, email and Wi-Fi problems land on whoever is least busy.",
      "New starters wait days for a laptop and accounts, and leavers keep access too long.",
      "Nobody is sure whether devices are patched or data is backed up.",
      "You pay for software licences nobody uses."
    ],
    deliver: [
      ["IT support", ["A remote help desk for your team in business hours", "Microsoft 365 or Google Workspace administration", "Onboarding and offboarding of users"]],
      ["Network management", ["Office network and Wi-Fi support", "On-site visits on the Team and Secure plans"]],
      ["Device and software support", ["Laptop setup, patching and antivirus", "Software installs and licence tidy-up", "Managed endpoint protection (EDR) on the Secure plan"]],
      ["Maintenance", ["Device monitoring and alerts", "Daily cloud backups on the Team and Secure plans", "A quarterly IT roadmap on the Secure plan"]]
    ],
    benefits: [
      ["Fewer interruptions", "Problems go to a help desk instead of pulling your team off their work."],
      ["Faster onboarding", "New starters get a ready laptop and accounts, and leavers lose access on time."],
      ["Predictable cost", "One monthly fee per company, up to the user limit, rather than surprise call-out bills."],
      ["Safer by default", "Patching, MFA and backups close the gaps behind many everyday incidents."]
    ],
    process: [
      ["IT review", "We review your devices, accounts, licences and backups.", "A list of users and devices, and admin access.", "Week 1"],
      ["Written plan and quote", "The right plan for your team size, with anything that needs fixing first.", "Approval of the plan.", "Within 48 hours"],
      ["Onboarding", "We set up monitoring, document your setup and fix urgent gaps.", "Time with whoever looks after IT today.", "Weeks 1 to 2"],
      ["Day-to-day support", "Your team contacts the help desk; we handle the rest.", "Report issues as they happen.", "Every month"],
      ["Regular review", "We review tickets, risks and licences and recommend improvements.", "A short review call.", "Quarterly on Secure"],
      ["Changes", "Moves, new offices and larger projects are quoted separately.", "Notice of upcoming changes.", "As needed"]
    ],
    timelineNote: "Support hours and response times are confirmed in your service agreement before you start.",
    excludes: ["Hardware and software licence purchases", "Larger projects such as office moves or new network installs (quoted separately)", "Support outside business hours, unless agreed", "Users or devices above the plan limit"],
    extras: [["Extra users above the plan limit", "Quoted per user"], ["One-off IT work outside a plan", "AED 199 an hour, in 30-minute blocks"]],
    faqs: [
      ["How much do managed IT services cost?", "Plans are AED 399 a month for up to 5 users, AED 1,199 for up to 15 users and AED 2,399 for up to 25 users. Prices exclude 5% VAT."],
      ["What are the support hours?", "The help desk runs in UAE business hours. Exact hours and response times are set out in your service agreement."],
      ["Do you come on site?", "The Team and Secure plans include one on-site visit a month. Extra visits are billed separately."],
      ["Is it priced per device?", "No. Plans are priced per company, up to the user limit shown."],
      ["Can I cancel?", "Yes. Monthly plans cancel with 30 days' notice. There's no 12-month contract."]
    ],
    related: ["security", "cloud", "ai"]
  },
  {
    id: "security", slug: "cybersecurity-services-uae", icon: "security",
    name: "Cybersecurity", short: "Assessments, pen tests, endpoint and data protection",
    outcome: "A clearer view of security risks and practical controls to reduce exposure.",
    title: "Cybersecurity Services in the UAE | Pen Testing & VAPT | TretaWeb",
    description: "Security health checks, web app penetration tests and VAPT for UAE businesses, with plain-English reports and a retest. From AED 1,499.",
    h1: "Cybersecurity services in the UAE",
    lead: "A clearer view of your security risks and practical controls to reduce exposure. Every assessment ends in a plain-English report with a prioritised list of fixes.",
    timeline: "About 5 working days to 3 weeks",
    pricing: ["security"],
    problem: [
      "A client, investor or regulator has asked how you protect their data.",
      "You've had a phishing attempt, a suspicious login or a compromised email account.",
      "You're about to launch a web app or API and want it tested first.",
      "Nobody has checked your email security, cloud settings or user access in a long time."
    ],
    deliver: [
      ["Security assessments", ["External vulnerability scan", "Microsoft 365 or Google Workspace security review", "Website and email checks (SPF, DKIM and DMARC)"]],
      ["Penetration testing", ["Web app and API testing against the OWASP Top 10", "Internal and external network testing (Full VAPT)", "Phishing simulation (Full VAPT)"]],
      ["Endpoint and data protection", ["MFA and email security setup", "Managed endpoint protection (EDR) with Managed IT Secure", "Daily backups with Managed IT Team and Secure"]],
      ["Reports and retests", ["Executive and technical reports", "A prioritised fix list", "A retest after fixes on pen tests and VAPT"]]
    ],
    benefits: [
      ["Know where you stand", "A clear picture of your weak points, ranked by risk."],
      ["Fix what matters first", "A prioritised list, so effort goes to the issues most likely to hurt you."],
      ["Answer security questions", "Reports you can share with clients and investors who ask how you protect data."],
      ["Less exposure", "Practical controls such as MFA and email security reduce common attacks."]
    ],
    process: [
      ["Scoping call", "We agree the systems in scope and the testing window.", "A list of systems and written permission to test.", "Day 1"],
      ["Written quote", "Scope, method, timeline and price.", "Approval of the quote.", "Within 48 hours"],
      ["Testing", "We test within the agreed window and stop if anything looks risky to live systems.", "A contact who can answer questions during testing.", "Days to 2 weeks"],
      ["Report", "Executive and technical findings, with a prioritised fix list.", "A walkthrough call with your team.", "After testing"],
      ["Fix", "Your team fixes the issues, or we quote to fix them.", "Fixes in place.", "Your schedule"],
      ["Retest", "We retest the fixed issues and update the report.", "Notice that fixes are done.", "Pen test and VAPT"]
    ],
    timelineNote: "Security testing reduces risk, but no test can guarantee a system is secure. Findings reflect the systems and time window tested.",
    excludes: ["Fixing the issues found (quoted separately, or done by your team)", "Compliance certification or formal audits", "Round-the-clock monitoring", "Systems outside the agreed scope"],
    extras: [["Fixes after testing", "Quoted from the report"], ["Security awareness training", "Included in Managed IT Secure"]],
    faqs: [
      ["How much does a penetration test cost?", "A Health Check is AED 1,499, a Web App Pen Test is AED 7,999 and a Full VAPT is AED 19,999. Prices exclude 5% VAT."],
      ["What is VAPT?", "Vulnerability Assessment and Penetration Testing. The assessment scans for known weaknesses; the penetration test tries to exploit them safely, the way an attacker would."],
      ["Will testing disrupt our systems?", "We agree scope and testing windows in writing first, and we don't run disruptive tests on live systems without your approval."],
      ["Do you issue a certificate?", "We provide a report and retest results. We don't issue compliance certifications."],
      ["How long does it take?", "A Health Check report arrives in about 5 working days. A Web App Pen Test takes about 1 to 2 weeks."]
    ],
    related: ["managed", "cloud", "web"]
  },
  {
    id: "cloud", slug: "cloud-solutions-uae", icon: "cloud",
    name: "Cloud Solutions", short: "Hosting, migration, backup, infrastructure",
    outcome: "Appropriate hosting, access, backup and recovery arrangements.",
    title: "Cloud Solutions in the UAE | Microsoft 365, AWS & Azure | TretaWeb",
    description: "Microsoft 365 and Google Workspace setup, cloud migration to AWS or Azure UAE regions, backups and managed cloud operations for UAE businesses.",
    h1: "Cloud solutions in the UAE",
    lead: "Hosting, access, backup and recovery arranged properly. We set up company email and files, move servers to AWS or Azure, and can run your cloud month to month.",
    timeline: "About 2 working days to 3 weeks",
    pricing: ["cloud"],
    problem: [
      "Company email still runs on personal accounts or an old server.",
      "Files live on laptops and USB drives, with no backup.",
      "A server in the office cupboard is ageing and nobody wants to touch it.",
      "Cloud bills keep growing and nobody knows why."
    ],
    deliver: [
      ["Cloud hosting", ["Hosting in AWS or Azure UAE regions", "Right-sized servers and databases"]],
      ["Migration", ["Email and file moves to Microsoft 365 or Google Workspace", "Server and app moves with a cut-over and rollback plan"]],
      ["Backup and recovery", ["Backups and monitoring from day one", "Backup and patch management with Cloud Ops"]],
      ["Infrastructure management", ["Uptime and cost monitoring", "CI/CD pipelines", "A monthly cost report", "Up to 10 engineer hours a month with Cloud Ops"]]
    ],
    benefits: [
      ["Work from anywhere, securely", "Company email and files with MFA, shared drives and the right permissions."],
      ["Recover from mistakes", "Backups mean a deleted file or failed server isn't the end of the story."],
      ["Know what you spend", "Cost monitoring and right-sizing keep the monthly bill in check."],
      ["Data in the UAE where it matters", "AWS and Azure UAE regions for workloads that need to stay in the country."]
    ],
    process: [
      ["Assessment", "We review what you run today, who uses it and what data it holds.", "Admin access and a list of users and systems.", "Day 1"],
      ["Written quote", "A migration plan with scope, timeline and price.", "Approval of the plan.", "Within 48 hours"],
      ["Prepare", "We set up accounts, regions, security and backups.", "Accounts opened in your company's name.", "Week 1"],
      ["Migrate", "We move email, files or servers, with a rollback plan for the cut-over.", "An agreed cut-over time.", "Weeks 1 to 3"],
      ["Handover", "Documentation and admin access, in your company's name.", "Sign-off.", "Final week"],
      ["Run", "Optional Cloud Ops keeps it patched, backed up and within budget.", "A monthly review.", "Every month"]
    ],
    timelineNote: "Typical timelines: Workspace Setup 2 to 3 working days, Cloud Move about 2 to 3 weeks.",
    excludes: ["Cloud provider bills (AWS, Azure), billed by the provider", "Microsoft 365 or Google Workspace licences, billed per user by the provider", "Software licences for migrated systems", "Data clean-up before migration, unless quoted"],
    extras: [["More than 10 users or 3 servers", "Quoted on request"], ["One-off cloud work outside a plan", "AED 199 an hour, in 30-minute blocks"]],
    faqs: [
      ["How much does cloud setup cost?", "Workspace Setup is AED 999, a Cloud Move is AED 7,999 and Cloud Ops is AED 1,999 a month. Prices exclude 5% VAT. Provider bills and licences are separate."],
      ["Where is my data stored?", "For AWS and Azure we can use UAE regions. For Microsoft 365 and Google Workspace, data location depends on the provider and plan."],
      ["Do I pay the cloud provider directly?", "Yes. Accounts are opened in your company's name and the provider bills you directly."],
      ["Will there be downtime?", "We plan cut-overs for quiet hours and keep a rollback plan ready."],
      ["Can you manage it after the move?", "Yes. Cloud Ops covers monitoring, patching, backups and up to 10 engineer hours a month, with 30 days' notice to cancel."]
    ],
    related: ["managed", "security", "web"]
  },
  {
    id: "ai", slug: "ai-business-automation-uae", icon: "ai",
    name: "AI & Business Automation", short: "Chatbots, WhatsApp, workflows, AI integrations",
    outcome: "Less repetitive manual work and more consistent handling of defined workflows.",
    title: "AI Automation Services in the UAE | WhatsApp AI & Workflows | TretaWeb",
    description: "WhatsApp AI assistants, chatbots and workflow automation for UAE businesses, in Arabic and English. Automation sprints from AED 2,999.",
    h1: "AI and business automation in the UAE",
    lead: "Less repetitive manual work and more consistent handling of routine workflows. We build WhatsApp assistants, connect your tools and automate the steps your team repeats every day.",
    timeline: "About 2 to 8 weeks",
    pricing: ["ai"],
    problem: [
      "Your team answers the same customer questions on WhatsApp all day.",
      "Leads arrive by form, email and WhatsApp, and some get missed.",
      "Staff copy data between spreadsheets, CRM and invoices by hand.",
      "You want to use AI but aren't sure where it would actually help."
    ],
    deliver: [
      ["Chatbots", ["A website chat assistant trained on your FAQs and documents", "Arabic and English", "Hand-off to a person when needed"]],
      ["WhatsApp automation", ["A WhatsApp assistant for common questions", "Lead capture and routing to your team or CRM"]],
      ["Workflow automation", ["Up to 3 workflows per Automation Sprint", "Zapier, Make or n8n", "CRM, email and spreadsheets connected, with error alerts"]],
      ["AI integrations and custom solutions", ["AI connected to your tools and data", "Guardrails and human approval steps", "A custom AI agent for one defined process, deployed privately"]]
    ],
    benefits: [
      ["Faster replies", "Customers get answers to common questions at any hour, in Arabic or English."],
      ["Fewer missed leads", "Every enquiry is captured and routed to the right person."],
      ["Less copy-paste", "Data moves between your tools on its own, with alerts if something fails."],
      ["People stay in control", "Hand-offs and approval steps keep a person in charge of decisions that matter."]
    ],
    process: [
      ["Discovery call", "We map the workflow or questions you want to automate.", "Examples of the work and the tools you use.", "Day 1"],
      ["Written quote", "What will be automated, how, and the price.", "Approval of the quote.", "Within 48 hours"],
      ["Build", "We build the assistant or workflows and connect your tools.", "FAQs, documents and tool access.", "Weeks 1 to 2"],
      ["Test", "We test with real examples before anything reaches customers.", "Sample questions and sign-off on answers.", "Before launch"],
      ["Launch", "We switch it on and show your team how it works.", "A short handover session.", "Launch day"],
      ["Tune", "We review answers and errors and improve accuracy each month.", "Flag anything that looks wrong.", "Monthly on the assistant"]
    ],
    timelineNote: "AI assistants can make mistakes. We add hand-offs and review steps so a person stays in control.",
    excludes: ["WhatsApp Business Platform messaging fees charged by Meta", "AI model usage fees above what's included", "Subscriptions for Zapier, Make or other tools", "Writing the FAQs and documents the assistant learns from"],
    extras: [["Extra workflows", "Quoted per workflow"], ["Hosting for the WhatsApp AI Assistant", "AED 199 a month (shown with the package)"]],
    faqs: [
      ["How much does AI automation cost?", "An Automation Sprint is AED 2,999, a WhatsApp AI Assistant is AED 3,999 plus AED 199 a month for hosting, and a Custom AI Agent starts at AED 24,999. Prices exclude 5% VAT."],
      ["Does the assistant speak Arabic?", "Yes. Assistants answer in Arabic and English."],
      ["What happens when the assistant can't answer?", "It hands the conversation to your team, with the details collected so far."],
      ["Is our data safe?", "We connect only the data a workflow needs and limit who can access it. Custom agents can be deployed privately."],
      ["Which tools can you connect?", "Most CRMs, email, spreadsheets and business apps, through Zapier, Make, n8n or their own APIs."]
    ],
    related: ["web", "managed", "cloud"]
  }
];
