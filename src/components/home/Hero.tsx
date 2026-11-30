"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { demoImages } from "@/data/images";
import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <FadeIn>
          <HeroCopy />
        </FadeIn>
        <FadeIn delay={0.12}>
          <HeroImage />
        </FadeIn>
      </div>
      </Container>
    </section>
  );
}

function HeroCopy() {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-widest text-accent">
        Girls PG · Aliganj · Lucknow
      </p>
      <h1 className="mt-4 font-display text-4xl leading-tight text-charcoal sm:text-5xl lg:text-[3.1rem]">
        {siteConfig.tagline}
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
        {siteConfig.heroSubtext}
      </p>
      <p className="mt-4 text-sm text-muted/90">
        CCTV · Biometric main gate · AC · Wi‑Fi · Food facility · Four branches
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button href="/branches" variant="primary" size="lg">
          Explore Our Branches
        </Button>
        <WhatsAppLink size="lg" label="Enquire on WhatsApp" />
      </div>
    </>
  );
}

function HeroImage() {
  return (
    <div className="relative overflow-hidden rounded-3xl shadow-xl ring-1 ring-primary/10">
      <div className="relative aspect-[5/4] sm:aspect-[4/3]">
        <Image
          src={demoImages.hero}
          alt="Placeholder accommodation photo — replace with actual Sara Girls PG property image"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>
      <p className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent px-4 py-3 text-xs text-white/90">
        Stock placeholder — not an actual property photograph
      </p>
    </div>
  );
}