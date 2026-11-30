import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "location",
    question: "Where is Sara Girls PG located?",
    answer:
      "Sara Girls PG is in Aliganj, Lucknow, Uttar Pradesh. Branch 1 is listed at MMS 1/116, SBI Colony, Sector A, Aliganj, 226024. Other branch addresses are shared on enquiry until published on this website.",
    approved: true,
  },
  {
    id: "branches-count",
    question: "How many branches does Sara Girls PG have?",
    answer:
      "Sara Girls PG has four branches in the Aliganj / Lucknow area. Explore each branch page for photos, facilities, and contact options.",
    approved: true,
  },
  {
    id: "facilities",
    question: "What facilities are available?",
    answer:
      "Confirmed facilities include CCTV surveillance, biometric main-gate access, air conditioning, refrigerator, washing machine, geyser, RO drinking water, water cooler, Wi‑Fi, and a food facility. Branch layout may affect how each amenity is used — ask management for specifics.",
    approved: true,
  },
  {
    id: "cctv",
    question: "Is CCTV surveillance available?",
    answer:
      "Yes, CCTV surveillance is provided at Sara Girls PG. Contact management for information about monitored areas.",
    approved: true,
  },
  {
    id: "biometric",
    question: "Does the PG have biometric main-gate access?",
    answer:
      "Yes, there is a biometric lock at the main gate. Residents and parents can enquire about registration and visitor procedures.",
    approved: true,
  },
  {
    id: "ac",
    question: "Is AC available?",
    answer:
      "Air conditioning facility is available. Room-wise AC details and any usage guidelines are confirmed when you enquire or visit.",
    approved: true,
  },
  {
    id: "wifi",
    question: "Is Wi‑Fi available?",
    answer:
      "Yes, Wi‑Fi is provided. Connection steps and any fair-use policy are explained by management during admission.",
    approved: true,
  },
  {
    id: "food",
    question: "Is food available?",
    answer:
      "A food facility is provided. Menu, meal timings, and whether meals are included in rent are not listed online — please ask on WhatsApp or during your visit.",
    approved: true,
  },
  {
    id: "room-options",
    question: "What are the room-sharing options?",
    answer:
      "Sara Girls PG offers single, double, and triple sharing categories where available. Which options are open depends on the branch — message us with your preferred branch.",
    approved: true,
  },
  {
    id: "monthly-charges",
    question: "What are the monthly charges?",
    answer:
      "Monthly rent and security deposit vary by branch, sharing type, and inclusions. We do not publish rates without owner confirmation. Enquire on WhatsApp or phone for current charges.",
    approved: true,
  },
  {
    id: "availability",
    question: "How can I check room availability?",
    answer:
      "Share your preferred branch, sharing type, and move-in date on WhatsApp. Management will confirm which beds are open.",
    approved: true,
  },
  {
    id: "visit",
    question: "How can I arrange a visit?",
    answer:
      "Call or WhatsApp us to schedule a property visit. Parents are welcome to attend. We will share directions — use the verified address for Branch 1 or ask for guidance to other branches.",
    approved: true,
  },
  {
    id: "contact",
    question: "How do I contact the management?",
    answer:
      "Use the WhatsApp button on this website, submit the enquiry form, or call +91 63935 29677. Verify the number with the owner before your first call if needed.",
    approved: true,
  },
];

export const approvedFaqs = faqs.filter((f) => f.approved);