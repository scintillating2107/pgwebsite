import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const baseUrl = siteConfig.url.replace(/\/$/, "");

export function createPageMetadata({
  title,
  description,
  path = "",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const canonical = `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  const isDefaultHomeTitle = title === siteConfig.seo.defaultTitle;
  const pageTitle = isDefaultHomeTitle
    ? { absolute: title }
    : title;
  const socialTitle = isDefaultHomeTitle
    ? title
    : `${title} | ${siteConfig.name}`;

  const ogImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: siteConfig.name,
  };

  return {
    title: pageTitle,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url],
    },
    robots: noIndex ? { index: false, follow: false } : undefined,
  };
}

export { baseUrl };