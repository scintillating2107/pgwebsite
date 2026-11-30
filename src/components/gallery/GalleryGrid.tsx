"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string; category?: string }[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = active !== null;

  const close = useCallback(() => setActive(null), []);

  const showPrev = useCallback(() => {
    setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  }, [images.length]);

  const showNext = useCallback(() => {
    setActive((i) => (i === null ? null : (i + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) {
      openerRef.current = null;
      return;
    }

    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      openerRef.current?.focus();
      openerRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (active === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, showNext, showPrev]);

  return (
    <>
      <GalleryImageGrid images={images} onSelect={setActive} />
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${images[active].alt}`}
          onClick={close}
        >
          <button
            ref={closeRef}
            type="button"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            onClick={close}
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-4"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-14"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next image"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <div
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[active].src}
              alt={images[active].alt}
              width={1200}
              height={800}
              className="h-auto max-h-[85vh] w-full rounded-lg object-contain"
            />
            <p className="mt-2 text-center text-sm text-white/80">
              {images[active].alt}
            </p>
            {images.length > 1 && (
              <p className="mt-1 text-center text-xs text-white/60">
                {active + 1} / {images.length}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function GalleryImageGrid({
  images,
  onSelect,
}: {
  images: { src: string; alt: string; category?: string }[];
  onSelect: (i: number) => void;
}) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {images.map((img, i) => (
        <button
          key={`${img.src}-${i}`}
          type="button"
          className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          onClick={() => onSelect(i)}
          aria-label={`View larger image: ${img.alt}`}
        >
          <Image
            src={img.src}
            alt=""
            width={600}
            height={400}
            className="h-auto w-full object-cover transition hover:opacity-95"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        </button>
      ))}
    </div>
  );
}