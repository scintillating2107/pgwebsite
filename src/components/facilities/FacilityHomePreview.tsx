import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { facilitiesCatalog } from "@/data/facilities";
import { FacilityIcon } from "@/components/facilities/FacilityIcon";

export function FacilityHomePreview() {
  return (
    <div className="rounded-3xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {facilitiesCatalog.map((f) => (
          <li key={f.id}>
            <Link
              href="/facilities"
              className="group flex h-full flex-col items-center rounded-2xl border border-transparent bg-cream/60 px-3 py-4 text-center transition-colors hover:border-primary/15 hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <FacilityIcon icon={f.icon} className="h-5 w-5" />
              </span>
              <span className="mt-2 text-xs font-medium leading-snug text-charcoal sm:text-sm">
                {f.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-muted">
        Meal timings, Wi‑Fi setup, and AC usage are explained when you enquire —{" "}
        <Link
          href="/facilities"
          className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
        >
          see facility details
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </p>
    </div>
  );
}