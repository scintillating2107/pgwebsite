import {
  Building2,
  Cctv,
  Fingerprint,
  MapPin,
  Utensils,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { trustHighlights } from "@/data/trust";

const iconMap: Record<string, LucideIcon> = {
  "building-2": Building2,
  "map-pin": MapPin,
  cctv: Cctv,
  fingerprint: Fingerprint,
  wifi: Wifi,
  utensils: Utensils,
};

export function TrustHighlights() {
  return (
    <Section className="border-y border-primary/10 bg-white !py-10">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {trustHighlights.map((item) => {
          const Icon = iconMap[item.icon] ?? MapPin;
          return (
            <div
              key={item.id}
              className="flex flex-col items-center rounded-2xl px-2 py-4 text-center md:items-start md:text-left"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cream text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <p className="mt-3 text-sm font-semibold text-charcoal">
                {item.title}
              </p>
              <p className="mt-1 hidden text-xs text-muted lg:block">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}