import { facilityGroups, getFacilityById } from "@/data/facilities";
import { FacilityIcon } from "@/components/facilities/FacilityIcon";
import { cn } from "@/lib/utils";

export function FacilityGrid({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("space-y-10", className)}>
      {facilityGroups.map((group) => (
        <div key={group.title}>
          <h3 className="mb-4 font-display text-lg text-charcoal sm:text-xl">
            {group.title}
          </h3>
          <ul
            className={cn(
              "grid gap-4",
              compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {group.ids.map((id) => {
              const facility = getFacilityById(id);
              if (!facility?.verified) return null;
              return (
                <li key={id}>
                  <article className="facility-card group flex h-full gap-4 rounded-2xl border border-primary/10 bg-white p-5 transition-shadow hover:border-primary/25 hover:shadow-md sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <FacilityIcon icon={facility.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-charcoal">
                        {facility.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {facility.description}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}