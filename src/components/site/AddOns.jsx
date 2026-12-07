import { Plus } from "lucide-react";
import { addons } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useEnquiry } from "./EnquiryContext";

export default function AddOns() {
  const { requestEnquiry } = useEnquiry();

  return (
    <section className="relative border-y border-border/60 bg-secondary py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Optional Upgrades"
            title="Additional services, added to any package."
            description="Extend your website with the tools that save you time and bring in more business."
          />
          <button
            type="button"
            onClick={() => requestEnquiry({})}
            className="inline-flex w-fit items-center gap-2 rounded-sm border border-primary/30 px-6 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-foreground transition hover:border-primary/70 hover:bg-primary/10"
          >
            Ask about upgrades
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {addons.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 50}>
                <div className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-5 transition duration-500 hover:border-primary/35">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary/5 text-primary transition duration-500 group-hover:bg-primary/15">
                    <Icon className="h-4.5 w-4.5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[0.92rem] font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}