import Image from "next/image";
import type { RoomType } from "@/types";
import { getPricingLabel } from "@/data/rooms";
import { Button } from "@/components/ui/Button";
import { roomEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function RoomCard({
  room,
  branchName,
}: {
  room: RoomType;
  branchName?: string;
}) {
  const waUrl = buildWhatsAppUrl(roomEnquiryMessage(room.title, branchName));
  const waLabel = branchName
    ? `WhatsApp enquiry — ${room.title} at ${branchName}`
    : `WhatsApp enquiry — ${room.title}`;

  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
      <div className="relative aspect-[4/3]">
        <Image
          src={room.image.src}
          alt={room.image.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-charcoal">{room.title}</h3>
        <p className="mt-1 text-sm text-muted">{room.occupancy}</p>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/85">
          {room.description}
        </p>
        <p className="mt-4 text-sm font-medium text-primary">
          {getPricingLabel(room)}
        </p>
        <div className="mt-5 flex gap-2">
          <Button href="/enquiry" variant="secondary" size="sm" className="flex-1">
            Enquire
          </Button>
          <Button
            href={waUrl}
            external
            variant="whatsapp"
            size="sm"
            className="flex-1"
            aria-label={waLabel}
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </article>
  );
}