import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Branch } from "@/types";
import { Button } from "@/components/ui/Button";
import { formatAddress } from "@/lib/utils";
import { branchEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function BranchCard({ branch }: { branch: Branch }) {
  const address = formatAddress(branch.address);
  const waUrl = buildWhatsAppUrl(
    branchEnquiryMessage(branch.name),
    branch.whatsappNumber
  );

  return (
    <article className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={branch.coverImage.src}
          alt={branch.coverImage.alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {!branch.addressVerified && (
          <span className="absolute left-3 top-3 max-w-[85%] rounded-lg bg-charcoal/85 px-2.5 py-1 text-xs text-white">
            Address — confirm with management
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-xl text-charcoal">{branch.name}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-sm text-muted">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span>{address}</span>
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/85">
          {branch.shortDescription}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button
            href={`/branches/${branch.slug}`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            View Branch Details
          </Button>
          <Button
            href={waUrl}
            external
            variant="whatsapp"
            size="sm"
            className="flex-1"
            aria-label={`WhatsApp enquiry for ${branch.name}`}
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </article>
  );
}