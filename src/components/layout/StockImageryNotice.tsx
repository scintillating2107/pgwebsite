import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function StockImageryNotice({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 rounded-xl border border-primary/15 bg-cream px-4 py-3 text-sm text-muted",
        className
      )}
      role="note"
    >
      <ImageIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
      <span>
        Photos shown are temporary placeholders. Real property images will replace
        them when provided by management.
      </span>
    </p>
  );
}