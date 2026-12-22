/* Our Work entries, using the brief's case-study template.
   Add client projects ONLY with the client's written permission.
   Label concept work as concept work. Outcomes must be verified. */

export const WORK = [
  {
    slug: "tretaweb-website",
    title: "The TretaWeb website",
    tagline: "Seven services, published prices and a quote builder, live in December 2026.",
    client: "TretaWeb",
    label: "In-house project",
    services: ["website-development-uae", "cloud-solutions-uae"],
    situation: "TretaWeb needed a website that explains seven services clearly, publishes prices in dirhams and turns visitors into qualified enquiries, on a setup the team can update without a developer on call.",
    scope: [
      "A multi-page website with a dedicated page for each service",
      "A quote builder that itemises one-time and monthly fees",
      "An enquiry form that emails the team and the customer",
      "Hosting with HTTPS, and automatic publishing from GitHub",
      "An SEO foundation: page titles, descriptions, structured data and a sitemap"
    ],
    timeline: "Designed, built and launched in December 2026.",
    deliverables: ["Responsive website", "Quote builder", "Enquiry handling", "Hosting and deployment setup", "SEO foundation"],
    outcome: "Live at web.tretaworld.com. Approved changes publish automatically within about 5 minutes.",
    images: [
      { src: "/assets/img/work/tretaweb-home.jpg", alt: "The TretaWeb home page on a desktop screen, with the headline Websites and online stores, fixed price, live in weeks, over a dotted globe.", w: 1200, h: 750 },
      { src: "/assets/img/work/tretaweb-pricing.jpg", alt: "The TretaWeb quote builder, with packages grouped by service and an itemised estimate showing one-time and monthly totals.", w: 1200, h: 750 }
    ],
    url: "https://web.tretaworld.com/"
  }
];
