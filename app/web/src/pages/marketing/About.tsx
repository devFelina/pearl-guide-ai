import { SectionLabel } from "@/components/marketing/SectionLabel";
import { aboutImages } from "@/data/destinations";

const ROWS = [
  {
    index: "01",
    title: "Built by travelers, for travelers",
    body: "Pearl Guide AI started from a simple frustration: itineraries go stale the moment weather, crowds, or plans change. We wanted a guide that keeps working after the plan is made, not just a static PDF.",
    image: aboutImages.story,
  },
  {
    index: "02",
    title: "Rooted in Sri Lanka",
    body: "From the hill country's tea trails to the ancient cities of the Cultural Triangle, our destination knowledge base is built specifically around Sri Lanka, not bolted on as an afterthought.",
    image: aboutImages.culture,
  },
];

export function About() {
  return (
    <div className="container-wide py-24">
      <SectionLabel index="00">About us</SectionLabel>
      <h1 className="mt-4 max-w-2xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance">
        A travel companion that understands the island as well as a local guide.
      </h1>
      <p className="mt-6 max-w-xl text-muted-foreground">
        Pearl Guide AI pairs an agentic planning core with live weather, crowd, and mapping data
        so every itinerary stays accurate, not just aspirational.
      </p>

      <div className="mt-24 flex flex-col gap-20">
        {ROWS.map((row, index) => (
          <div
            key={row.title}
            className="grid items-center gap-8 lg:grid-cols-2"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
              <img
                src={row.image}
                alt={row.title}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
              <span className="font-heading text-6xl font-extrabold text-muted-foreground/10">
                {row.index}
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight">{row.title}</h2>
              <p className="mt-3 text-muted-foreground">{row.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
