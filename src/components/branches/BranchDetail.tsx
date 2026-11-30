import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import type { Branch } from "@/types";
import type { RoomType } from "@/types";
import { formatAddress } from "@/lib/utils";
import { getRoomById } from "@/data/rooms";
import { FacilityGrid } from "@/components/facilities/FacilityGrid";
import { approvedFaqs } from "@/data/faqs";
import { RoomCard } from "@/components/rooms/RoomCard";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { FaqList } from "@/components/faq/FaqList";
import { BranchCard } from "@/components/branches/BranchCard";
import { branches } from "@/data/branches";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { branchEnquiryMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";
import { FacilitiesVaryNotice } from "@/components/layout/FacilitiesVaryNotice";

export function BranchDetail({ branch }: { branch: Branch }) {
  const address = formatAddress(branch.address);
  const rooms = branch.roomTypeIds
    .map((id) => getRoomById(id))
    .filter((r): r is RoomType => Boolean(r));
  const faqItems = approvedFaqs.filter((f) => branch.faqIds?.includes(f.id));
  const related = branches.filter((b) => b.id !== branch.id).slice(0, 3);

  return (
    <>
      <div className="relative h-[40vh] min-h-[280px] max-h-[480px] w-full">
        <Image
          src={branch.coverImage.src}
          alt={branch.coverImage.alt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl text-white sm:text-4xl">
              {branch.name}
            </h1>
          </div>
        </div>
      </div>

      <Section>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our Branches", href: "/branches" },
            { label: branch.name },
          ]}
        />
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="font-display text-2xl text-charcoal">About this branch</h2>
            <p className="leading-relaxed text-muted">{branch.description}</p>
            {!branch.addressVerified && (
              <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                Street address for this branch is pending owner confirmation.
                Please enquire before visiting.
              </p>
            )}
          </div>
          <aside className="h-fit rounded-2xl border border-primary/10 bg-cream p-6">
            <h3 className="font-display text-lg text-charcoal">
              Contact & location
            </h3>
            <p className="mt-3 flex gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden />
              {address}
            </p>
            <p className="mt-3">
              <a
                href={`tel:${siteConfig.contact.phoneTel}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {branch.phone ?? siteConfig.contact.phone}
              </a>
            </p>
            <WhatsAppLink
              message={branchEnquiryMessage(branch.name)}
              phone={branch.whatsappNumber}
              className="mt-4 w-full"
              size="md"
              label={`WhatsApp — ${branch.name}`}
            />
            <Button
              href={branch.location.googleMapsUrl}
              external
              variant="secondary"
              size="sm"
              className="mt-4 w-full"
            >
              Open in Google Maps
            </Button>
          </aside>
        </div>
      </Section>

      <Section cream>
        <h2 className="mb-6 font-display text-2xl text-charcoal">
          Rooms at this branch
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} branchName={branch.name} />
          ))}
        </div>
      </Section>

      <Section>
        <h2 className="mb-6 font-display text-2xl text-charcoal">Facilities</h2>
        <FacilityGrid compact />
        <FacilitiesVaryNotice className="mt-6" />
      </Section>

      <Section cream>
        <h2 className="mb-6 font-display text-2xl text-charcoal">Gallery</h2>
        <StockImageryNotice className="mb-6" />
        <GalleryGrid images={branch.photos} />
      </Section>

      <Section>
        <h2 className="mb-6 font-display text-2xl text-charcoal">FAQ</h2>
        <FaqList
          items={faqItems.length ? faqItems : approvedFaqs.slice(0, 4)}
        />
      </Section>

      {related.length > 0 && (
        <Section cream>
          <h2 className="mb-6 font-display text-2xl text-charcoal">
            Other branches
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((b) => (
              <BranchCard key={b.id} branch={b} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}