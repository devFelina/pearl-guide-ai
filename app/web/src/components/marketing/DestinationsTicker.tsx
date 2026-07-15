import { tickerImages } from "@/data/destinations";

export function DestinationsTicker() {
  const images = [...tickerImages, ...tickerImages];

  return (
    <div className="relative overflow-hidden border-y border-border bg-muted/40 py-4">
      <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div className="flex w-max animate-marquee gap-4">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt=""
            className="h-24 w-40 shrink-0 object-cover grayscale transition-all duration-500 hover:grayscale-0"
          />
        ))}
      </div>
    </div>
  );
}
