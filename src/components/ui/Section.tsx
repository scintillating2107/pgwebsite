import { cn } from "@/lib/utils";
import { Container } from "./Container";

export function Section({
  children,
  className,
  id,
  cream = false,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  cream?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn(
        "py-14 sm:py-16 lg:py-20",
        cream ? "bg-cream" : "bg-white",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}