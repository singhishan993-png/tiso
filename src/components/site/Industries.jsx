import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { industries } from "./data";
import SectionHeading from "./SectionHeading";

export default function Industries() {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-industry-card]");
    const amount = card ? card.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section
      id="industries"
      className="relative scroll-mt-24 border-t border-border/60 bg-secondary py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Design that understands your market."
            description="We have built for property, hospitality, wellness, retail and professional services — each with its own language, buyer and conversion path."
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous industries"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-primary/60 hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next industries"
              className="flex h-11 w-11 items-center justify-center rounded-sm border border-border text-muted-foreground transition hover:border-primary/60 hover:text-primary"
            >
              <ArrowRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {industries.map((industry) => (
            <article
              key={industry.name}
              data-industry-card
              className="group relative w-[76%] shrink-0 snap-start overflow-hidden rounded-xl border border-primary/15 transition duration-500 hover:border-primary/45 sm:w-[46%] lg:w-[calc(25%-15px)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#241f18] via-[#151210] to-[#0b0a08]">
                {industry.image ? (
                  <Image
                    src={industry.image}
                    alt={`${industry.name} website design`}
                    fittingType="fill"
                    className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-[900ms] group-hover:scale-105 group-hover:opacity-95"
                  />
                ) : (
                  <>
                    <span aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-primary/15" />
                    <span aria-hidden className="absolute bottom-0 left-6 h-24 w-[1px] bg-gradient-to-t from-primary/40 to-transparent" />
                  </>
                )}
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/45 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-heading text-xl text-foreground">{industry.name}</h3>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-muted-foreground">
                    {industry.blurb}
                  </p>
                  <span aria-hidden className="mt-4 block h-px w-0 bg-primary/70 transition-all duration-500 group-hover:w-12" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}