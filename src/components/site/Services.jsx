import { ArrowUpRight } from "lucide-react";
import { services } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { useEnquiry } from "./EnquiryContext";

export default function Services() {
  const { requestEnquiry } = useEnquiry();

  return (
    <section id="services" className="relative scroll-mt-24 border-t border-border/60 bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Our Services"
            title={
              <>
                Everything your website needs,
                <br className="hidden sm:block" /> built by one focused team.
              </>
            }
          />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            From a first business site to a complex custom build — designed, developed and
            maintained under one roof.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 60}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-primary/15 bg-white/[0.02] p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-primary/45 hover:bg-white/[0.035] hover:shadow-[0_30px_60px_-40px_rgba(214,184,137,0.65)]">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
                  />
                  <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-primary/25 bg-primary/5 text-primary transition duration-500 group-hover:border-primary/50 group-hover:bg-primary/10">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-heading text-[1.15rem] leading-snug text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.83rem] leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => requestEnquiry({ websiteType: service.title })}
                      className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-[#e7cda3]"
                    >
                      Explore
                    </button>
                    <span
                      aria-hidden
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-primary transition duration-300 group-hover:border-primary/60 group-hover:bg-primary/10 group-hover:text-primary"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}