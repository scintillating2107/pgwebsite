import Link from "next/link";
import { MapPin } from "lucide-react";
import { createPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";

export const metadata = createPageMetadata({
  title: "Page not found",
  description: "The page you requested could not be found on Sara Girls PG.",
  path: "/404",
  noIndex: true,
});

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="That link may be outdated. You can still explore our branches or message us about accommodation in Aliganj."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "404" },
        ]}
      />
      <Section cream>
        <div className="mx-auto max-w-lg text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-4 py-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            Aliganj · Lucknow
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/">Back to home</Button>
            <Button href="/branches" variant="secondary">
              View branches
            </Button>
          </div>
          <div className="mt-8 flex justify-center">
            <WhatsAppLink size="md" label="Message on WhatsApp" />
          </div>
          <p className="mt-6">
            <Link
              href="/contact"
              className="text-sm font-medium text-primary underline underline-offset-4"
            >
              Contact page
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}