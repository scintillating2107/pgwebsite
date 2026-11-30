export type SharingType = "single" | "double" | "triple";

export interface Address {
  line1: string;
  line2?: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface GeoLocation {
  lat?: number;
  lng?: number;
  googleMapsUrl: string;
}

export interface RoomType {
  id: string;
  sharingType: SharingType;
  title: string;
  description: string;
  occupancy: string;
  image: { src: string; alt: string };
  /** Include only owner-confirmed values */
  monthlyRent?: string;
  deposit?: string;
  availability?: "available" | "limited" | "waitlist" | "unknown";
  branchIds: string[];
}

/** Owner-confirmed Sara Girls PG facilities only */
export type FacilityId =
  | "cctv"
  | "biometric"
  | "ac"
  | "refrigerator"
  | "washing-machine"
  | "geyser"
  | "ro-water"
  | "water-cooler"
  | "wifi"
  | "food";

export interface Facility {
  id: FacilityId;
  name: string;
  description: string;
  icon: string;
  group: "security" | "comfort" | "water" | "connectivity" | "food";
  verified: boolean;
}

export interface Branch {
  id: string;
  slug: string;
  /** Display name — update when owner supplies official branch names */
  name: string;
  shortDescription: string;
  description: string;
  address: Address;
  addressVerified: boolean;
  phone?: string;
  whatsappNumber?: string;
  coverImage: { src: string; alt: string };
  photos: { src: string; alt: string; category: string }[];
  roomTypeIds: string[];
  facilityIds: FacilityId[];
  location: GeoLocation;
  faqIds?: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  approved: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  role?: string;
  branchId?: string;
  rating?: number;
  date?: string;
  approved: boolean;
}

export interface TrustHighlight {
  id: string;
  title: string;
  description: string;
  icon: string;
  verified: boolean;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}