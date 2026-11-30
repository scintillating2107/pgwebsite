import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { RoomCard } from "@/components/rooms/RoomCard";
import { roomTypes } from "@/data/rooms";
import { branches } from "@/data/branches";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { StockImageryNotice } from "@/components/layout/StockImageryNotice";

export const metadata = createPageMetadata({
  title: "Rooms & Accommodation",
  description:
    "Single, double and triple sharing at Sara Girls PG, Aliganj Lucknow. Enquire for pricing and availability.",
  path: "/rooms",
});

export default function RoomsPage() {
  return (
    <>
      <PageHeader
        title="Rooms & Accommodation"
        description="Sharing categories offered across our branches. Monthly charges and deposits are confirmed on enquiry."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Rooms" },
        ]}
      />
      <Section cream>
        <StockImageryNotice className="mb-8" />
        <div className="grid gap-6 md:grid-cols-3">
          {roomTypes.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
        <p className="mt-10 text-sm text-muted">
          Availability varies by branch. Explore{" "}
          {branches.map((b, i) => (
            <span key={b.id}>
              <Link href={`/branches/${b.slug}`} className="text-primary underline">
                {b.name}
              </Link>
              {i < branches.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>
        <div className="mt-8 flex justify-center">
          <WhatsAppLink size="lg" label="Ask about rooms on WhatsApp" />
        </div>
      </Section>
    </>
  );
}