import { siteConfig } from "@/config/site";
import type { Branch } from "@/types";
import { demoImages } from "./images";
import { allConfirmedFacilityIds } from "./facilities";

const aliganjMapsQuery =
  "https://www.google.com/maps/search/?api=1&query=Aliganj%2C+Lucknow%2C+Uttar+Pradesh";

const verifiedMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=MMS+1%2F116%2C+SBI+Colony%2C+Sector+A%2C+Aliganj%2C+Lucknow%2C+226024";

function placeholderGallery(branchLabel: string, coverSrc: string) {
  return [
    {
      src: coverSrc,
      alt: `Placeholder photograph — ${branchLabel} exterior (replace with actual property photo)`,
      category: "exterior",
    },
    ...demoImages.gallery.slice(0, 4).map((src, i) => ({
      src,
      alt: `Placeholder photograph — ${branchLabel} interior ${i + 1} (stock image, not actual property)`,
      category: "interior",
    })),
  ];
}

const covers = [
  demoImages.branches.sbi,
  demoImages.branches.kapoorthala,
  demoImages.branches.nirala,
  demoImages.branches.sectorB,
];

/**
 * Four branches — only Branch 1 has a verified public address.
 * Update names, addresses, and photos when the owner supplies them.
 */
export const branches: Branch[] = [
  {
    id: "branch-1",
    slug: "branch-one",
    name: "Sara Girls PG — Branch 1",
    shortDescription:
      "Aliganj branch at the verified SBI Colony, Sector A address. Enquire for rooms and visit slots.",
    description:
      "Branch 1 is listed at MMS 1/116, SBI Colony, Sector A, Aliganj — the publicly verified Sara Girls PG location. Students and parents can schedule a visit to view rooms, understand sharing options, and speak with management about admission.",
    address: {
      line1: siteConfig.defaultAddress.line1,
      locality: siteConfig.defaultAddress.locality,
      city: siteConfig.defaultAddress.city,
      state: siteConfig.defaultAddress.state,
      pincode: siteConfig.defaultAddress.pincode,
      country: siteConfig.defaultAddress.country,
    },
    addressVerified: true,
    phone: siteConfig.contact.phone,
    whatsappNumber: siteConfig.contact.whatsapp,
    coverImage: {
      src: covers[0],
      alt: "Placeholder cover — Branch 1 (replace with actual Sara Girls PG photo)",
    },
    photos: placeholderGallery("Branch 1", covers[0]),
    roomTypeIds: ["single-sharing", "double-sharing", "triple-sharing"],
    facilityIds: allConfirmedFacilityIds,
    location: { googleMapsUrl: verifiedMapsUrl },
    faqIds: approvedFaqIds(),
  },
  {
    id: "branch-2",
    slug: "branch-two",
    name: "Sara Girls PG — Branch 2",
    shortDescription:
      "Second Sara Girls PG location in Aliganj, Lucknow. Street address to be added by the owner.",
    description:
      "Sara Girls PG operates a second branch in the Aliganj area. The full street address will be published here once confirmed. WhatsApp or call us to ask for directions, room types, and availability at Branch 2.",
    address: {
      line1: "Address pending owner confirmation",
      locality: "Aliganj",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226024",
      country: "India",
    },
    addressVerified: false,
    phone: siteConfig.contact.phone,
    whatsappNumber: siteConfig.contact.whatsapp,
    coverImage: {
      src: covers[1],
      alt: "Placeholder cover — Branch 2 (replace with actual Sara Girls PG photo)",
    },
    photos: placeholderGallery("Branch 2", covers[1]),
    roomTypeIds: ["single-sharing", "double-sharing", "triple-sharing"],
    facilityIds: allConfirmedFacilityIds,
    location: { googleMapsUrl: aliganjMapsQuery },
    faqIds: approvedFaqIds(),
  },
  {
    id: "branch-3",
    slug: "branch-three",
    name: "Sara Girls PG — Branch 3",
    shortDescription:
      "Third branch in Aliganj. Contact management for the confirmed address and room options.",
    description:
      "Branch 3 extends Sara Girls PG's girls-only accommodation options in Lucknow. We will update this page with the verified address and property photographs when provided. Enquire to learn which sharing types are open.",
    address: {
      line1: "Address pending owner confirmation",
      locality: "Aliganj",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226024",
      country: "India",
    },
    addressVerified: false,
    phone: siteConfig.contact.phone,
    whatsappNumber: siteConfig.contact.whatsapp,
    coverImage: {
      src: covers[2],
      alt: "Placeholder cover — Branch 3 (replace with actual Sara Girls PG photo)",
    },
    photos: placeholderGallery("Branch 3", covers[2]),
    roomTypeIds: ["single-sharing", "double-sharing", "triple-sharing"],
    facilityIds: allConfirmedFacilityIds,
    location: { googleMapsUrl: aliganjMapsQuery },
    faqIds: approvedFaqIds(),
  },
  {
    id: "branch-4",
    slug: "branch-four",
    name: "Sara Girls PG — Branch 4",
    shortDescription:
      "Fourth Aliganj branch. Message us for directions once the owner confirms the location.",
    description:
      "Sara Girls PG's fourth branch serves residents who want another Aliganj option. Address, gallery, and branch-specific room details will appear here after owner verification. Parents and students are welcome to enquire and arrange a visit.",
    address: {
      line1: "Address pending owner confirmation",
      locality: "Aliganj",
      city: "Lucknow",
      state: "Uttar Pradesh",
      pincode: "226024",
      country: "India",
    },
    addressVerified: false,
    phone: siteConfig.contact.phone,
    whatsappNumber: siteConfig.contact.whatsapp,
    coverImage: {
      src: covers[3],
      alt: "Placeholder cover — Branch 4 (replace with actual Sara Girls PG photo)",
    },
    photos: placeholderGallery("Branch 4", covers[3]),
    roomTypeIds: ["single-sharing", "double-sharing", "triple-sharing"],
    facilityIds: allConfirmedFacilityIds,
    location: { googleMapsUrl: aliganjMapsQuery },
    faqIds: approvedFaqIds(),
  },
];

function approvedFaqIds(): string[] {
  return [
    "location",
    "branches-count",
    "facilities",
    "cctv",
    "biometric",
    "ac",
    "wifi",
    "food",
    "room-options",
    "monthly-charges",
    "availability",
    "visit",
    "contact",
  ];
}

export function getBranchBySlug(slug: string): Branch | undefined {
  return branches.find((b) => b.slug === slug);
}

export function getAllBranchSlugs(): string[] {
  return branches.map((b) => b.slug);
}