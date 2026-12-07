import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "./data";
import SectionHeading from "./SectionHeading";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative border-t border-border/60 bg-secondary py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Frequently Asked"
          title="Answers before you enquire."
          description="If your question is not here, ask it in the enquiry form — we answer every message personally."
          align="center"
        />

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition hover:bg-white/[0.02] sm:px-8"
                  >
                    <span
                      className={cn(
                        "text-[0.95rem] font-medium transition-colors",
                        isOpen ? "text-primary" : "text-foreground",
                      )}
                    >
                      {faq.question}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-primary">
                      {isOpen ? <Minus className="h-3.5 w-3.5" aria-hidden /> : <Plus className="h-3.5 w-3.5" aria-hidden />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  hidden={!isOpen}
                  className="px-6 pb-6 text-[0.85rem] leading-[1.8] text-muted-foreground sm:px-8"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}