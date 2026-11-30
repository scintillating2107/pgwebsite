"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { X } from "lucide-react";

export function GalleryGrid({
  images,
}: {
  images: { src: string; alt: string; category?: string }[];
}) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close]);

  return (
    <>
      <GalleryImageGrid images={images} onSelect={setActive} />
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={close}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={close}
            aria-label="Close preview"
          >
            <X className="h-6 w-6" />
          </button>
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
          className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl focus-visible:ring-2 focus-visible:ring-primary"
          onClick={() => onSelect(i)}
          aria-label={`View larger image: ${img.alt}`}
        >
          <Image
            src={img.src}
            alt={img.alt}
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