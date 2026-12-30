/** Site-wide configuration — replace placeholder values before deployment */

export const siteConfig = {
  name: "Avionieer Engineering Services",
  shortName: "AES",
  tagline: "Engineering confidence into every flight",
  description:
    "Avionieer Engineering Services provides aircraft modifications, avionics integration, medical aviation solutions, manufacturing, repair, and test-bench engineering.",
  /** @placeholder Replace with verified production URL */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://avioineer.com",
  email: "aesfo97@harba-x.com",
  phone: "+92 302 8955247",
  landline: "051-2755595",
  address: {
    full: "Office No 27, Third Floor, Faisal Shopping Plaza, Opp. GPO Saddar, Rawalpindi",
    street: "Office No 27, Third Floor, Faisal Shopping Plaza, Opp. GPO Saddar",
    city: "Rawalpindi",
    country: "Pakistan",
  },
  /** @placeholder Replace with verified working hours */
  workingHours: "[WORKING HOURS — PLACEHOLDER]",
  /** @placeholder Add verified social links */
  social: {
    linkedin: "",
    twitter: "",
  },
  ogImage: "/brand/logo-full.png",
  thirdPartyDisclaimer:
    "Third-party product and company names are trademarks of their respective owners. Their appearance does not imply endorsement, partnership, or authorization.",
} as const;

export type SiteConfig = typeof siteConfig;
