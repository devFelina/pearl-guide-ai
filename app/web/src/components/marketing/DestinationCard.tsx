import type { Destination } from "@/data/destinations";

export function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="group relative aspect-[4/5] overflow-hidden border border-border">
      <img
        src={destination.image}
        alt={destination.name}
        className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-gold uppercase">
          {destination.region}
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-white">{destination.name}</h3>
        <p className="text-sm text-white/70">{destination.tag}</p>
        <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/60 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:mt-2 group-hover:max-h-24 group-hover:opacity-100">
          {destination.description}
        </p>
      </div>
    </article>
  );
}
