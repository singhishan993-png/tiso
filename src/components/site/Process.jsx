import { steps } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="How It Works"
          title="A calm, five-step process from first call to launch."
          description="No vague timelines or disappearing developers. You always know what stage your project is at, and what happens next."
          align="center"
        />

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[23px] top-0 h-full w-px bg-gradient-to-b from-primary/30 via-primary/15 to-transparent md:left-0 md:right-0 md:top-6 md:h-px md:w-full md:bg-gradient-to-r"
          />
          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative pl-16 md:pl-0">
                <Reveal delay={i * 90}>
                  <span className="absolute left-0 top-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-primary/35 bg-[#090807] font-heading text-sm text-primary md:relative md:mb-6">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-lg text-foreground md:mt-0">{step.title}</h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}