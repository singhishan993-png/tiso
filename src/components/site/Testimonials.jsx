import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "./data";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const item = testimonials[index];

  const move = (dir) =>
    setIndex((prev) => (prev + dir + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading eyebrow="Kind Words" title="What working with us feels like." align="center" />

        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12">
          <div className="flex items-start justify-between gap-6">
            <Quote className="h-8 w-8 shrink-0 text-primary/40" aria-hidden />
            <span className="rounded-full border border-border px-3 py-1 text-[0.55rem] uppercase tracking-[0.18em] text-muted-foreground">
              Sample testimonial
            </span>
          </div>

          <blockquote aria-live="polite" className="mt-6 font-heading text-xl leading-[1.6] text-foreground sm:text-2xl">
            “{item.quote}”
          </blockquote>

          <div className="mt-8 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[0.8rem] font-semibold text-foreground">{item.name}</p>
              <p className="mt-1 text-[0.7rem] text-muted-foreground">{item.detail}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="mr-2 flex gap-1.5" role="tablist" aria-label="Choose testimonial">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      i === index ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-primary/40",
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous testimonial"
                className="rounded-sm border border-border p-2.5 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next testimonial"
                className="rounded-sm border border-border p-2.5 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
              >
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-[0.72rem] text-muted-foreground">
          Sample testimonials are illustrative examples used to demonstrate the layout — they are
          not real customer endorsements.
        </p>
      </div>
    </section>
  );
}