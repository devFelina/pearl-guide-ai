import { SectionLabel } from "@/components/marketing/SectionLabel";
import { DestinationsGrid } from "@/components/marketing/DestinationsGrid";
import { destinations } from "@/data/destinations";

export function Destinations() {
  return (
    <div className="container-wide py-24">
      <SectionLabel index="00">Destinations</SectionLabel>
      <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
        Eight places to build your Sri Lanka trip around.
      </h1>
      <p className="mt-6 max-w-xl text-muted-foreground">
        A preview of destinations already mapped in our knowledge base — from ancient rock
        fortresses to wildlife safaris and colonial coastlines.
      </p>

      <div className="mt-16">
        <DestinationsGrid destinations={destinations} />
      </div>
    </div>
  );
}

export default Destinations;
