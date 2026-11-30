import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import {
  getAllBranchSlugs,
  getBranchBySlug,
} from "@/data/branches";
import { BranchDetail } from "@/components/branches/BranchDetail";
import { formatAddress } from "@/lib/utils";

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
  });
}

export default async function BranchPage({ params }: PageProps) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);
  if (!branch) notFound();

  const address = formatAddress(branch.address);

  const branchJsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: branch.name,
    description: branch.description,
    telephone: branch.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: branch.address.line1,
      addressLocality: branch.address.locality,
      addressRegion: branch.address.state,
      postalCode: branch.address.pincode,
      addressCountry: "IN",
    },
    ...(branch.addressVerified
      ? {}
      : { disambiguatingDescription: "Address pending owner verification." }),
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