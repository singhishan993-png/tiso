import { useEffect } from "react";
import { X, Mail, Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { STATUSES, statusStyles, formatDate } from "./status";

export default function EnquiryDetail({ enquiry, onClose, onStatusChange, saving }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const phoneDigits = (enquiry.phone || "").replace(/[^\d+]/g, "");

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Enquiry details">
      <button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 cursor-default bg-black/80 backdrop-blur-sm" />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-primary/20 bg-[#12100E] p-6 sm:rounded-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-primary">Enquiry · {formatDate(enquiry.created_date)}</p>
            <h2 className="mt-2 font-heading text-2xl text-foreground">{enquiry.full_name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{enquiry.business_name || "No business name given"}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="rounded-sm border border-border p-2 text-muted-foreground transition hover:border-primary/50 hover:text-primary"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <a href={`mailto:${enquiry.email}`} className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-[0.72rem] text-foreground transition hover:border-primary/50 hover:text-primary">
            <Mail className="h-3.5 w-3.5" aria-hidden /> {enquiry.email}
          </a>
          <a href={`tel:${phoneDigits}`} className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-[0.72rem] text-foreground transition hover:border-primary/50 hover:text-primary">
            <Phone className="h-3.5 w-3.5" aria-hidden /> {enquiry.phone}
          </a>
          <a
            href={`https://wa.me/${phoneDigits.replace(/^\+/, "")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-2 text-[0.72rem] text-foreground transition hover:border-primary/50 hover:text-primary"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
          </a>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5 text-sm">
          <div>
            <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Website type</dt>
            <dd className="mt-1 text-foreground">{enquiry.website_type}</dd>
          </div>
          <div>
            <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Preferred package</dt>
            <dd className="mt-1 text-foreground">{enquiry.package || "Not specified"}</dd>
          </div>
          <div>
            <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Budget</dt>
            <dd className="mt-1 text-foreground">{enquiry.budget || "Not specified"}</dd>
          </div>
          <div>
            <dt className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Current status</dt>
            <dd className="mt-1">
              <span className={cn("rounded-full border px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.14em]", statusStyles[enquiry.status || "New"])}>
                {enquiry.status || "New"}
              </span>
            </dd>
          </div>
        </dl>

        <div className="mt-5">
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Project requirements</p>
          <p className="mt-2 whitespace-pre-line text-[0.88rem] leading-relaxed text-foreground/90">
            {enquiry.requirements}
          </p>
        </div>

        <div className="mt-7 border-t border-border pt-5">
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">Update status</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                disabled={saving}
                onClick={() => onStatusChange(enquiry.id, status)}
                className={cn(
                  "rounded-sm border px-3.5 py-2 text-[0.66rem] uppercase tracking-[0.14em] transition disabled:opacity-50",
                  (enquiry.status || "New") === status
                    ? "border-primary/70 bg-primary/15 text-primary"
                    : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}