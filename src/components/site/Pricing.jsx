import { Check, ArrowUpRight } from "lucide-react";
import { pricing } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useEnquiry } from "./EnquiryContext";
import { cn } from "@/lib/utils";

export default function Pricing() {
  const { requestEnquiry } = useEnquiry();

  return (
    <section id="pricing" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Transparent starting prices, scoped to your project."
          description="Every project is quoted in writing before we begin. These are starting prices — final cost depends on pages, design depth and functionality."
          align="center"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border bg-card p-7 transition duration-500 sm:p-8",
                  plan.popular
                    ? "border-primary/50 shadow-[0_40px_100px_-50px_rgba(214,184,137,0.75)] lg:-mt-4 lg:mb-4"
                    : "border-border hover:border-primary/30",
                )}
              >
                {plan.popular ? (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground">
                    Most Popular
                  </span>
                ) : null}

                <h3 className="font-heading text-xl text-foreground">{plan.name}</h3>
                <p className="mt-2 min-h-[2.6rem] text-[0.8rem] leading-relaxed text-muted-foreground">
                  {plan.tagline}
                </p>

                <div className="mt-6 flex items-end gap-2 border-b border-border pb-6">
                  <span className="font-heading text-4xl text-foreground">{plan.price}</span>
                  <span className="pb-1 text-[0.7rem] uppercase tracking-[0.16em] text-muted-foreground">
                    onwards
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-[0.84rem] text-muted-foreground">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => requestEnquiry({ package: plan.name })}
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] transition duration-300",
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-[#e7cda3] hover:shadow-[0_0_50px_-12px_rgba(214,184,137,0.8)]"
                      : "border border-primary/30 text-foreground hover:border-primary/70 hover:bg-primary/10",
                  )}
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-[0.78rem] text-muted-foreground">
          Prices exclude domain, hosting and third-party subscriptions. GST billed separately where applicable.
        </p>
      </div>
    </section>
  );
}