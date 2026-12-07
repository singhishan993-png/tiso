import { Check } from "lucide-react";
import { whyUs } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-border/60 bg-secondary py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,184,137,0.1),transparent_68%)] blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Why Choose TISWEBX"
              title="A studio built on craft, clarity and results."
              description="We are a small, senior team of designers and developers. You work directly with the people building your site — no account managers, no handoffs, no template shortcuts."
            />
            <Reveal>
              <div className="mt-9 rounded-xl border border-primary/20 bg-card p-6">
                <p className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Our promise</p>
                <p className="mt-3 font-heading text-lg leading-relaxed text-foreground">
                  “Every site we ship is one we would be proud to put our own name on.”
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Fixed quotes</span>
                  <span>Clear timelines</span>
                  <span>Human support</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 50}>
                  <div className="group flex gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-primary/25 text-primary transition duration-300 group-hover:border-primary/60 group-hover:bg-primary/10">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <h3 className="flex items-center gap-2 text-[0.95rem] font-semibold text-foreground">
                        {item.title}
                        <Check className="h-3.5 w-3.5 text-primary opacity-0 transition group-hover:opacity-100" aria-hidden />
                      </h3>
                      <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}