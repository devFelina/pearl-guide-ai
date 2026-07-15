import { motion } from "framer-motion";
import { CloudSun, MapPinned, ShieldCheck, Sparkles } from "lucide-react";

import { SectionLabel } from "@/components/marketing/SectionLabel";
import { EASE_OUT_EXPO } from "@/lib/motion";

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-drafted itineraries",
    description:
      "Tell us your pace, budget, and interests. Our planning agent drafts a day-by-day route across Sri Lanka in seconds.",
    span: "lg:col-span-7",
  },
  {
    icon: CloudSun,
    title: "Live weather awareness",
    description: "Forecasts and crowd signals are checked continuously, not just once at booking.",
    span: "lg:col-span-5",
  },
  {
    icon: MapPinned,
    title: "Real-time re-planning",
    description:
      "Rain rolling into Ella or a beach getting crowded in Mirissa? Your itinerary quietly adapts.",
    span: "lg:col-span-5",
  },
  {
    icon: ShieldCheck,
    title: "Safety & local know-how",
    description:
      "Emergency info, scam alerts, and on-the-fly translation travel with you, in your pocket.",
    span: "lg:col-span-7",
  },
];

export function FeatureHighlights() {
  return (
    <section className="container-wide py-24">
      <div className="grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <SectionLabel index="01">Why Pearl Guide AI</SectionLabel>
          <h2 className="mt-4 max-w-lg text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-balance">
            Planning that keeps working after you've booked.
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted-foreground md:text-right md:text-base">
          Most trip planners stop at the itinerary PDF. Pearl Guide AI stays with you, adjusting
          for weather, crowds, and the unexpected.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: index * 0.08 }}
            className={`border border-border bg-card p-8 ${feature.span}`}
          >
            <feature.icon className="size-6 text-gold" />
            <h3 className="mt-6 font-heading text-lg font-bold">{feature.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
