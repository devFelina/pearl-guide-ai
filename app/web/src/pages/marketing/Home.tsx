import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { CTASection } from "@/components/marketing/CTASection";
import { DestinationsGrid } from "@/components/marketing/DestinationsGrid";
import { DestinationsTicker } from "@/components/marketing/DestinationsTicker";
import { FeatureHighlights } from "@/components/marketing/FeatureHighlights";
import { Hero } from "@/components/marketing/Hero";
import { SectionLabel } from "@/components/marketing/SectionLabel";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";

export function Home() {
  return (
    <>
      <Hero />
      <DestinationsTicker />
      <FeatureHighlights />

      <section className="container-wide py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="02">Where you could go</SectionLabel>
            <h2 className="mt-4 max-w-lg text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-balance">
              A taste of the island.
            </h2>
          </div>
          <Button variant="outline" render={<Link to="/destinations" />}>
            View all destinations
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>

        <div className="mt-12">
          <DestinationsGrid destinations={destinations.slice(0, 4)} />
        </div>
      </section>

      <CTASection />
    </>
  );
}

export default Home;
