import {
  AirVent,
  Cctv,
  Droplets,
  Fingerprint,
  Flame,
  GlassWater,
  Refrigerator,
  Utensils,
  WashingMachine,
  Wifi,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  cctv: Cctv,
  fingerprint: Fingerprint,
  "air-vent": AirVent,
  refrigerator: Refrigerator,
  "washing-machine": WashingMachine,
  flame: Flame,
  droplets: Droplets,
  "glass-water": GlassWater,
  wifi: Wifi,
  utensils: Utensils,
};

export function FacilityIcon({
  icon,
  className,
}: {
  icon: string;
  className?: string;
}) {
  const Icon = iconMap[icon] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}