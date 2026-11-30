import { siteConfig } from "@/config/site";

/** Shown when NEXT_PUBLIC_SHOW_DEV_PLACEHOLDERS=true — staging / pre-launch only. */
export function SiteDevNotice() {
  if (!siteConfig.showDevelopmentPlaceholders) return null;

  return (
    <div
      className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-950"
      role="status"
    >
      Preview site — some branch details and photos are placeholders until the owner
      confirms them.
    </div>
  );
}