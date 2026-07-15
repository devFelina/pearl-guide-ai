import { SectionLabel } from "@/components/marketing/SectionLabel";
import { howItWorksImages } from "@/data/destinations";

const STEPS = [
  {
    step: "01",
    title: "Tell us about your trip",
    body: "Share your dates, pace, budget, and interests — from ancient cities to surf breaks.",
  },
  {
    step: "02",
    title: "The planning agent drafts an itinerary",
    body: "A LangGraph-driven planning core drafts a day-by-day route using your profile and a Sri Lanka destination knowledge base.",
  },
  {
    step: "03",
    title: "Every stop gets fact-checked",
    body: "Travel times and opening hours are verified against live maps data before anything is finalized — never left to memory.",
  },
  {
    step: "04",
    title: "Your itinerary keeps adapting",
    body: "Weather and crowd forecasts are monitored continuously. If conditions shift, we re-plan from where you left off.",
  },
];

export function HowItWorks() {
  return (
    <div className="container-wide py-24">
      <SectionLabel index="00">How it works</SectionLabel>
      <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
        From a blank page to a living itinerary.
      </h1>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          {STEPS.map((item) => (
            <div key={item.step} className="flex gap-5 border-t border-border pt-6">
              <span className="font-heading text-2xl font-bold text-gold">{item.step}</span>
              <div>
                <h3 className="font-heading text-lg font-bold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4">
          <img
            src={howItWorksImages.planning}
            alt="Planning a Sri Lanka itinerary"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
          <img
            src={howItWorksImages.live}
            alt="Adapting an itinerary in real time"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default HowItWorks;
