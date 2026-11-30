import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  breadcrumbs,
  className,
}: {
  title: string;
  description?: string;
  breadcrumbs: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-b border-primary/10 bg-cream/80",
        className
      )}
    >
      <Container className="py-8 sm:py-10">
        <Breadcrumbs items={breadcrumbs} className="mb-4 text-sm text-muted" />
        <h1 className="mt-4 font-display text-3xl text-charcoal sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </Container>
    </div>
  );
}