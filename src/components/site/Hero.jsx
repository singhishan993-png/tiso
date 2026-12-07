import { ArrowUpRight, ArrowDown } from "lucide-react";
import LaptopMockup from "./LaptopMockup";
import { Eyebrow, GoldButton, GhostButton } from "./bits";
import { highlights } from "./data";
import { useEnquiry } from "./EnquiryContext";
import Reveal from "./Reveal";

export default function Hero() {
  const { requestEnquiry } = useEnquiry();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(214,184,137,0.16),transparent_66%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-[-15%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(214,184,137,0.08),transparent_70%)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
          <div>
            <Reveal>
              <Eyebrow>Website Design &amp; Development Studio</Eyebrow>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 font-heading text-[2.6rem] leading-[1.04] text-foreground sm:text-6xl lg:text-[4.35rem]">
                Websites That
                <br />
                Build Brands.
                <br />
                <span className="text-gold italic">Drive Growth.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-[1rem] leading-[1.8] text-muted-foreground sm:text-[1.06rem]">
                We design and develop powerful, high-performing websites that help businesses
                establish credibility, attract customers, and grow online.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <GoldButton onClick={() => requestEnquiry({})}>
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </GoldButton>
                <GhostButton onClick={() => scrollTo("portfolio")}>
                  Explore Our Work
                  <ArrowDown className="h-4 w-4 transition duration-300 group-hover:translate-y-0.5" aria-hidden />
                </GhostButton>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 grid grid-cols-2 gap-y-6 border-t border-border/70 pt-6 sm:grid-cols-4 sm:divide-x sm:divide-border/70">
                {highlights.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex flex-col gap-2.5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                    <Icon className="h-4 w-4 text-primary" aria-hidden />
                    <span className="text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:pl-4">
            <LaptopMockup />
          </Reveal>
        </div>
      </div>
    </section>
  );
}