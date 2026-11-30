import { cn } from "@/lib/utils";

export function FacilitiesVaryNotice({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm leading-relaxed text-muted", className)} role="note">
      Facilities listed reflect what Sara Girls PG offers across branches. Layout and
      availability can differ by location — confirm specifics for your preferred branch
      when you enquire or visit.
    </p>
  );
}