import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { services } from "./data";

const company = [
  { label: "Home", hash: "home" },
  { label: "How It Works", hash: "process" },
  { label: "Industries", hash: "industries" },
  { label: "Portfolio", hash: "portfolio" },
  { label: "Pricing", hash: "pricing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[#0c0a09]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" hash="home" className="flex items-center gap-3" aria-label="TISWEBX home">
              <span className="relative flex h-9 w-9 items-center justify-center">
                <span aria-hidden className="absolute inset-0 rotate-45 rounded-[7px] border border-primary/55" />
                <span className="font-heading text-sm text-primary">T</span>
              </span>
              <span className="text-[0.78rem] font-semibold uppercase tracking-[0.42em] text-foreground">
                {site.wordmark}
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[0.82rem] leading-relaxed text-muted-foreground">
              {site.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-sm border border-border px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition hover:border-primary/50 hover:text-primary"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Company</p>
            <ul className="mt-5 space-y-2.5">
              {company.map((item) => (
                <li key={item.hash}>
                  <Link
                    to="/"
                    hash={item.hash}
                    className="text-[0.82rem] text-muted-foreground transition hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Services</p>
            <ul className="mt-5 space-y-2.5">
              {services.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <Link
                    to="/"
                    hash="services"
                    className="text-[0.82rem] text-muted-foreground transition hover:text-primary"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-primary">Contact</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-2 text-[0.82rem] text-muted-foreground transition hover:text-primary">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className="flex items-start gap-2 text-[0.82rem] text-muted-foreground transition hover:text-primary">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden />
                  {site.phone}
                </a>
              </li>
              <li className="text-[0.82rem] leading-relaxed text-muted-foreground">{site.hours}</li>
              <li className="text-[0.82rem] leading-relaxed text-muted-foreground">{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.72rem] text-muted-foreground">Copyright © 2026 {site.name}. All rights reserved.</p>
          <p className="text-[0.72rem] text-muted-foreground">
            Portfolio projects shown are demonstration websites created by {site.name}.
          </p>
        </div>
      </div>
    </footer>
  );
}