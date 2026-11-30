import type { Facility, FacilityId } from "@/types";

/** Confirmed Sara Girls PG facilities — do not add unverified amenities here. */
export const facilitiesCatalog: Facility[] = [
  {
    id: "cctv",
    name: "CCTV surveillance",
    description:
      "CCTV is provided at Sara Girls PG. Contact management for coverage details.",
    icon: "cctv",
    group: "security",
    verified: true,
  },
  {
    id: "biometric",
    name: "Biometric main-gate lock",
    description:
      "Biometric access control at the main gate. Ask management about registration for residents and visitors.",
    icon: "fingerprint",
    group: "security",
    verified: true,
  },
  {
    id: "ac",
    name: "Air conditioning",
    description:
      "AC facility is available. Enquire about room-wise installation and usage guidelines.",
    icon: "air-vent",
    group: "comfort",
    verified: true,
  },
  {
    id: "refrigerator",
    name: "Refrigerator",
    description:
      "Refrigerator facility for resident use. Confirm placement and sharing arrangement with management.",
    icon: "refrigerator",
    group: "comfort",
    verified: true,
  },
  {
    id: "washing-machine",
    name: "Washing machine",
    description:
      "Washing machine on premises. Ask staff about usage schedule and care instructions.",
    icon: "washing-machine",
    group: "comfort",
    verified: true,
  },
  {
    id: "geyser",
    name: "Geyser",
    description:
      "Geyser facility for hot water. Confirm availability for your room type on enquiry.",
    icon: "flame",
    group: "comfort",
    verified: true,
  },
  {
    id: "ro-water",
    name: "RO drinking water",
    description:
      "RO drinking water facility. Residents should confirm refill points with on-site staff.",
    icon: "droplets",
    group: "water",
    verified: true,
  },
  {
    id: "water-cooler",
    name: "Water cooler",
    description:
      "Water cooler for drinking water. Contact management for location and maintenance.",
    icon: "glass-water",
    group: "water",
    verified: true,
  },
  {
    id: "wifi",
    name: "Wi‑Fi",
    description:
      "Wi‑Fi connectivity for residents. Speed, login, and fair-use details are shared on enquiry.",
    icon: "wifi",
    group: "connectivity",
    verified: true,
  },
  {
    id: "food",
    name: "Food facility",
    description:
      "Food facility is provided. Meal plans, timings, and pricing are confirmed directly with management.",
    icon: "utensils",
    group: "food",
    verified: true,
  },
];

export const allConfirmedFacilityIds: FacilityId[] = facilitiesCatalog.map(
  (f) => f.id
);

export const facilityGroups: {
  title: string;
  ids: FacilityId[];
}[] = [
  {
    title: "Security and access",
    ids: ["cctv", "biometric"],
  },
  {
    title: "Comfort and convenience",
    ids: ["ac", "refrigerator", "washing-machine", "geyser"],
  },
  {
    title: "Water",
    ids: ["ro-water", "water-cooler"],
  },
  {
    title: "Connectivity",
    ids: ["wifi"],
  },
  {
    title: "Food",
    ids: ["food"],
  },
];

export function getFacilityById(id: string): Facility | undefined {
  return facilitiesCatalog.find((f) => f.id === id);
}

export function getFacilitiesByIds(ids: FacilityId[]): Facility[] {
  return ids
    .map((id) => getFacilityById(id))
    .filter((f): f is Facility => Boolean(f));
}