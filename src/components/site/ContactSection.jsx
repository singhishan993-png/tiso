import { Mail, Phone, Clock, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import EnquiryForm from "./EnquiryForm";

export default function ContactSection() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(214,184,137,0.12),transparent_70%)] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Start a Project"
              title="Tell us about the website you need."
              description="Share a few details and we will come back with a clear plan, timeline and price. No pressure, no jargon."
            />

            <div className="mt-9 space-y-5">
              <a href={`mailto:${site.email}`} className="group flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-primary/25 text-primary transition group-hover:border-primary/60 group-hover:bg-primary/10">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">Email</span>
                  <span className="block text-[0.92rem] text-foreground transition group-hover:text-primary">{site.email}</span>
                </span>
              </a>

              <a href={`tel:${site.phoneHref}`} className="group flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-primary/25 text-primary transition group-hover:border-primary/60 group-hover:bg-primary/10">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">Phone</span>
                  <span className="block text-[0.92rem] text-foreground transition group-hover:text-primary">{site.phone}</span>
                </span>
              </a>

              <a
                href={`https://wa.me/${site.whatsappHref}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-primary/25 text-primary transition group-hover:border-primary/60 group-hover:bg-primary/10">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">WhatsApp</span>
                  <span className="block text-[0.92rem] text-foreground transition group-hover:text-primary">{site.whatsapp}</span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-muted-foreground">
                  <Clock className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">Studio hours</span>
                  <span className="block text-[0.92rem] text-foreground">{site.hours}</span>
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-border text-muted-foreground">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.22em] text-muted-foreground">Where we work</span>
                  <span className="block text-[0.92rem] text-foreground">{site.location}</span>
                </span>
              </div>
            </div>

            <p className="mt-8 border-t border-border pt-6 text-[0.78rem] text-muted-foreground">
              {site.responseTime}
            </p>
          </div>

          <Reveal delay={100}>
            <EnquiryForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}