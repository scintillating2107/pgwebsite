import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/whatsapp/FloatingWhatsApp";
import { MobileEnquiryBar } from "@/components/layout/MobileEnquiryBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { Analytics } from "@/components/analytics/Analytics";
import { SiteDevNotice } from "@/components/layout/SiteDevNotice";
import { siteConfig } from "@/config/site";
import { baseUrl } from "@/lib/metadata";
import { branches } from "@/data/branches";
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  openGraph: {
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
};

const organizationId = `${baseUrl}/#organization`;
const verifiedBranch =
  branches.find((b) => b.addressVerified) ?? branches[0];
const verifiedBranchId = `${baseUrl}/branches/${verifiedBranch.slug}#lodging`;

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      legalName: siteConfig.legalName,
      description: siteConfig.description,
      url: baseUrl,
      telephone: siteConfig.contact.phoneTel,
      areaServed: {
        "@type": "City",
        name: "Lucknow",
      },
    },
    {
      "@type": "LodgingBusiness",
      "@id": verifiedBranchId,
      name: verifiedBranch.name,
      description: verifiedBranch.description,
      url: `${baseUrl}/branches/${verifiedBranch.slug}`,
      telephone: siteConfig.contact.phoneTel,
      parentOrganization: { "@id": organizationId },
      address: {
        "@type": "PostalAddress",
        streetAddress: verifiedBranch.address.line1,
        addressLocality: verifiedBranch.address.locality,
        addressRegion: verifiedBranch.address.state,
        postalCode: verifiedBranch.address.pincode,
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white pb-20 text-charcoal lg:pb-0">
        <Analytics />
        <JsonLd data={siteJsonLd} />
        <SiteDevNotice />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:ring-2 focus:ring-primary"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileEnquiryBar />
      </body>
    </html>
  );
}