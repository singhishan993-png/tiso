import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEnquiry } from "./EnquiryContext";
import { site } from "@/lib/site";

const links = [
  { label: "Home", hash: "home" },
  { label: "Services", hash: "services" },
  { label: "How It Works", hash: "process" },
  { label: "Industries", hash: "industries" },
  { label: "Portfolio", hash: "portfolio" },
  { label: "Pricing", hash: "pricing" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

function Wordmark({ onClick }) {
  return (
    <Link to="/" hash="home" onClick={onClick} className="flex items-center gap-3" aria-label="TISWEBX home">
      <span className="relative flex h-9 w-9 items-center justify-center">
        <span aria-hidden className="absolute inset-0 rotate-45 rounded-[7px] border border-primary/55" />
        <span className="font-heading text-sm text-primary">T</span>
      </span>
      <span className="text-[0.78rem] font-semibold uppercase tracking-[0.42em] text-foreground">
        {site.wordmark}
      </span>
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { requestEnquiry } = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-[#090807]/92 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-10">
          <Wordmark />

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {links.map((item) => (
              <Link
                key={item.hash}
                to="/"
                hash={item.hash}
                className="text-[0.78rem] text-muted-foreground transition-colors duration-300 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              className="hidden items-center gap-2 text-[0.75rem] text-muted-foreground transition hover:text-primary lg:flex"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              {site.phone}
            </a>
            <button
              type="button"
              onClick={() => requestEnquiry({})}
              className="ml-2 hidden items-center gap-2 rounded-sm border border-primary/45 px-5 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-foreground transition duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary sm:inline-flex"
            >
              Book a Discovery Call
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="ml-1 rounded-sm border border-border p-2.5 text-foreground transition hover:border-primary/50 hover:text-primary xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[60] flex flex-col bg-[#090807] xl:hidden">
          <div className="flex h-[4.5rem] items-center justify-between px-5 sm:px-8">
            <Wordmark onClick={() => setOpen(false)} />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="rounded-sm border border-border p-2.5 text-foreground transition hover:border-primary/50 hover:text-primary"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-10 sm:px-8">
            <ul className="divide-y divide-border/70">
              {links.map((item) => (
                <li key={item.hash}>
                  <Link
                    to="/"
                    hash={item.hash}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-heading text-xl text-foreground transition hover:text-primary"
                  >
                    {item.label}
                    <span className="text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">View</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                requestEnquiry({});
              }}
              className="mt-8 w-full rounded-sm bg-primary px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground"
            >
              Book a Discovery Call
            </button>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              {site.email} · {site.phone}
            </p>
          </nav>
        </div>
      ) : null}
    </>
  );
}