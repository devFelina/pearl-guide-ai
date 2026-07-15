import { DestinationCard } from "@/components/marketing/DestinationCard";
import type { Destination } from "@/data/destinations";

export function DestinationsGrid({ destinations }: { destinations: Destination[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {destinations.map((destination) => (
        <DestinationCard key={destination.slug} destination={destination} />
      ))}
    </div>
  );
}
