import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";

export function FinalCta() {
  return (
    <section className="bg-primary py-16 text-white sm:py-20">
      <Container className="text-center">
        <h2 className="font-display text-3xl sm:text-4xl">
          Find Your Place at Sara Girls PG
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/85">
          Explore our four branches in Aliganj, Lucknow, and contact us to know
          more about rooms, facilities, pricing, and availability.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button href="/branches" variant="accent" size="lg">
            Explore Branches
          </Button>
          <WhatsAppLink size="lg" label="Enquire on WhatsApp" />
          <Button
            href={`tel:${siteConfig.contact.phoneTel}`}
            variant="secondary"
            size="lg"
            className="!border-white/40 !bg-white/10 !text-white hover:!bg-white/20"
            aria-label={`Call Sara Girls PG at ${siteConfig.contact.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call Now
          </Button>
        </div>
      </Container>
    </section>
  );
}