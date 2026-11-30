import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import {
  getAllBranchSlugs,
  getBranchBySlug,
} from "@/data/branches";
import { BranchDetail } from "@/components/branches/BranchDetail";
import { formatAddress } from "@/lib/utils";
import { baseUrl } from "@/lib/metadata";
import { siteConfig } from "@/config/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBranchSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);
  if (!branch) return {};
  return createPageMetadata({
    title: branch.name,
    description: `${branch.shortDescription} Girls PG in Aliganj, Lucknow. Enquire for rooms and charges.`,
    path: `/branches/${slug}`,
    noIndex: !branch.addressVerified,
  });
}

export default async function BranchPage({ params }: PageProps) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);
  if (!branch) notFound();

  const address = formatAddress(branch.address);

  const branchJsonLd = branch.addressVerified
    ? {
        "@context": "https://schema.org",
        "@type": "LodgingBusiness",
        name: branch.name,
        description: branch.description,
        url: `${baseUrl}/branches/${slug}`,
        telephone: branch.phone,
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.name,
          url: baseUrl,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: branch.address.line1,
          addressLocality: branch.address.locality,
          addressRegion: branch.address.state,
          postalCode: branch.address.pincode,
          addressCountry: "IN",
        },
      }
    : {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: branch.name,
        description: branch.description,
        url: `${baseUrl}/branches/${slug}`,
        isPartOf: {
          "@type": "WebSite",
          name: siteConfig.name,
          url: baseUrl,
        },
      };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchJsonLd) }}
      />
      <BranchDetail branch={branch} />
      <span className="sr-only">{address}</span>
    </>
  );
}