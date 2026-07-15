import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { ctaImage } from "@/data/destinations";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-28 text-white">
      <img
        src={ctaImage}
        alt=""
        className="absolute inset-0 size-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/40 via-neutral-950/80 to-neutral-950" />

      <div className="container-wide relative flex flex-col items-start gap-6">
        <h2 className="max-w-2xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
          Sri Lanka is waiting. Let's build your itinerary.
        </h2>
        <p className="max-w-lg text-white/60">
          Create a free account and get a personalized, live-adapting Sri Lanka itinerary in
          minutes.
        </p>
        <Button size="lg" render={<Link to="/signup" />}>
          Start planning
          <ArrowRight data-icon="inline-end" />
        </Button>
      </div>
    </section>
  );
}
