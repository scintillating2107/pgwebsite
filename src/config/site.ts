/** Central business configuration — update with owner-verified details before production. */

export const COPYRIGHT_YEAR = 2026;

export const siteConfig = {
  name: "Sara Girls PG",
  legalName: "Sara Girls PG",
  /** Primary hero headline */
  tagline: "Your Comfort. Your Space. Your Home Away From Home.",
  heroSubtext:
    "Discover comfortable girls' PG accommodation in Aliganj, Lucknow, with four branches and facilities designed to make everyday living more convenient.",
  description:
    "Girls' PG in Aliganj, Lucknow — four branches, CCTV, biometric gate, AC, Wi‑Fi, food facility, and more. Enquire on WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://saragirlspg.in",
  locale: "en_IN",

  contact: {
    phone: "+91 63935 29677",
    phoneTel: "+916393529677",
    whatsapp: "916393529677",
    email: undefined as string | undefined,
  },

  defaultAddress: {
    line1: "MMS 1/116, SBI Colony, Sector A",
    locality: "Aliganj",
    city: "Lucknow",
    state: "Uttar Pradesh",
    pincode: "226024",
    country: "India",
  },

  showDevelopmentPlaceholders:
    process.env.NEXT_PUBLIC_SHOW_DEV_PLACEHOLDERS === "true",

  features: {
    showTestimonials: false,
    enquiryBackendEnabled: false,
    stickyMobileEnquiry: true,
  },

  seo: {
    titleTemplate: "%s | Sara Girls PG",
    defaultTitle:
      "Sara Girls PG — Girls PG in Aliganj Lucknow | 4 Branches",
    defaultDescription:
      "Girls PG in Aliganj, Lucknow. Four branches, CCTV, biometric main gate, AC, Wi‑Fi, food facility & more. Enquire for rooms, pricing and visits.",
  },
} as const;