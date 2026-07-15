import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { heroImage } from "@/data/destinations";

export function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-end overflow-hidden bg-neutral-950 text-white">
      <img
        src={heroImage}
        alt="Coastal palm trees over turquoise water in Sri Lanka"
        className="absolute inset-0 size-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-neutral-950/10" />

      <div className="container-wide relative flex flex-col gap-8 pt-32 pb-24">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase"
        >
          Your AI tour guide for Sri Lanka
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.1 }}
          className="max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-balance"
        >
          Itineraries that adapt as fast as the island does.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.2 }}
          className="max-w-xl text-base text-white/70 md:text-lg"
        >
          Pearl Guide AI drafts a personalized Sri Lanka itinerary, verifies it against live
          weather and crowd data, and re-plans on the fly so every day still works.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3"
        >
          <Button size="lg" render={<Link to="/signup" />}>
            Plan my trip
            <ArrowRight data-icon="inline-end" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10" render={<Link to="/destinations" />}>
            Explore destinations
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
