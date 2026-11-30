import { googleMapsEmbedUrl } from "@/lib/google-maps";

export function GoogleMapsEmbed({
  query,
  title,
}: {
  query: string;
  title: string;
}) {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-primary/10 bg-cream shadow-sm sm:aspect-video">
      <iframe
        title={title}
        src={googleMapsEmbedUrl(query)}
        className="absolute inset-0 h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}