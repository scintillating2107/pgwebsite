import type { RoomType } from "@/types";
import { demoImages } from "./images";

export const roomTypes: RoomType[] = [
  {
    id: "single-sharing",
    sharingType: "single",
    title: "Single sharing",
    description:
      "One resident per room where offered — suited for students and working women who prefer more personal space.",
    occupancy: "1 resident",
    image: {
      src: demoImages.rooms.single,
      alt: "Placeholder — single sharing room (replace with actual Sara Girls PG photo)",
    },
    availability: "unknown",
    branchIds: ["branch-1", "branch-2", "branch-3", "branch-4"],
  },
  {
    id: "double-sharing",
    sharingType: "double",
    title: "Double sharing",
    description:
      "Two residents share a room — a popular choice for friends or classmates moving to Lucknow together.",
    occupancy: "2 residents",
    image: {
      src: demoImages.rooms.double,
      alt: "Placeholder — double sharing room (replace with actual Sara Girls PG photo)",
    },
    availability: "unknown",
    branchIds: ["branch-1", "branch-2", "branch-3", "branch-4"],
  },
  {
    id: "triple-sharing",
    sharingType: "triple",
    title: "Triple sharing",
    description:
      "Three residents per room at select branches — ask management which locations currently offer triple sharing.",
    occupancy: "3 residents",
    image: {
      src: demoImages.rooms.triple,
      alt: "Placeholder — triple sharing room (replace with actual Sara Girls PG photo)",
    },
    availability: "unknown",
    branchIds: ["branch-1", "branch-2", "branch-3", "branch-4"],
  },
];

export function getRoomById(id: string): RoomType | undefined {
  return roomTypes.find((r) => r.id === id);
}

export function getPricingLabel(room: RoomType): string {
  if (room.monthlyRent) {
    return `${room.monthlyRent}/month`;
  }
  return "Contact us for current pricing and availability.";
}

export function availabilityLabel(
  status: RoomType["availability"]
): { label: string; tone: "green" | "amber" | "neutral" } | null {
  switch (status) {
    case "available":
      return { label: "Ask about availability", tone: "neutral" };
    case "limited":
      return { label: "Limited — enquire now", tone: "amber" };
    case "waitlist":
      return { label: "Waitlist open", tone: "amber" };
    case "unknown":
    default:
      return null;
  }
}