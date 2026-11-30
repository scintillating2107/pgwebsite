import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm"
    >
      <span
        className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-display text-sm font-semibold text-white shadow-sm"
        aria-hidden
      >
        SG
      </span>
      <span className="flex flex-col">
        <span className="font-display text-lg font-semibold leading-tight text-primary sm:text-xl">
          {siteConfig.name}
        </span>
        {!compact && (
          <span className="text-[11px] text-muted group-hover:text-charcoal transition-colors">
            Aliganj · Lucknow
          </span>
        )}
      </span>
    </Link>
  );
}