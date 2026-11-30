import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/metadata";
import { branches } from "@/data/branches";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/branches",
    "/rooms",
    "/facilities",
    "/gallery",
    "/faq",
    "/contact",
    "/enquiry",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const lastModified = new Date("2025-12-01");

  return [
    ...staticRoutes.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...branches
      .filter((b) => b.addressVerified)
      .map((b) => ({
        url: `${baseUrl}/branches/${b.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.85,
      })),
  ];
}