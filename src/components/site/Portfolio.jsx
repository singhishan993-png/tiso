import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { categories, projects } from "./data";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import SitePreview from "./SitePreview";
import { useEnquiry } from "./EnquiryContext";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const { requestEnquiry } = useEnquiry();

  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <section id="portfolio" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Demo projects, built to show what's possible."
            description="These are demonstration websites created by TISWEBX to illustrate our design range. They are clearly labelled demos — not client endorsements."
          />
        </div>

        <div
          role="tablist"
          aria-label="Filter portfolio by category"
          className="mt-12 flex flex-wrap gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={filter === category}
              type="button"
              onClick={() => setFilter(category)}
              className={cn(
                "rounded-sm border px-4 py-2 text-[0.66rem] font-semibold uppercase tracking-[0.16em] transition duration-300",
                filter === category
                  ? "border-primary/70 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, i) => (
            <Reveal key={project.id} delay={i * 60}>
              <article className="group flex h-full flex-col">
                <div className="relative">
                  <div className="overflow-hidden rounded-xl border border-border bg-card transition duration-500 group-hover:border-primary/40">
                    <SitePreview project={project} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full border border-primary/30 bg-black/70 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-primary backdrop-blur">
                    Demo
                  </span>
                </div>
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-heading text-lg text-foreground">{project.name}</h3>
                    <span className="text-[0.6rem] uppercase tracking-[0.18em] text-muted-foreground">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActive(project)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-primary transition hover:text-[#e7cda3]"
                  >
                    View Project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-xl border border-border bg-card p-7 sm:flex-row">
          <p className="max-w-md text-[0.9rem] leading-relaxed text-muted-foreground">
            Want something in this direction? Tell us about your brand and we will design a
            direction built specifically for you.
          </p>
          <button
            type="button"
            onClick={() => requestEnquiry({ websiteType: "Custom Web Application" })}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-[#e7cda3]"
          >
            Start Your Project
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {active ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={`${active.name} demo preview`}>
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setActive(null)}
            className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-sm"
          />
          <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-primary/20 bg-[#12100E] p-6 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[0.6rem] uppercase tracking-[0.22em] text-primary">
                  Demo project · {active.category}
                </span>
                <h3 className="mt-2 font-heading text-2xl text-foreground">{active.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close preview"
                className="rounded-sm border border-border p-2 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <div className="mt-6">
              <SitePreview project={active} large />
            </div>
            <p className="mt-6 text-[0.9rem] leading-relaxed text-muted-foreground">{active.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {active.tags.map((tag) => (
                <span key={tag} className="rounded-sm border border-border px-3 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const type = active.category === "E-commerce" ? "E-commerce Website" : "Business Website";
                setActive(null);
                requestEnquiry({ websiteType: type });
              }}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-[#e7cda3] sm:w-auto"
            >
              Build something like this
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}