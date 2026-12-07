import { cn } from "@/lib/utils";
import { statusStyles, formatDate } from "./status";

export default function EnquiryList({ enquiries, onSelect }) {
  if (!enquiries.length) {
    return (
      <div className="rounded-xl border border-border bg-card p-10 text-center">
        <p className="font-heading text-lg text-foreground">No enquiries here yet</p>
        <p className="mt-2 text-sm text-muted-foreground">
          New enquiries from the website will appear in this list automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="hidden grid-cols-[1.4fr_1.2fr_0.9fr_0.8fr_0.7fr] gap-4 border-b border-border px-5 py-3 text-[0.58rem] uppercase tracking-[0.18em] text-muted-foreground lg:grid">
        <span>Client</span>
        <span>Project</span>
        <span>Package</span>
        <span>Status</span>
        <span>Received</span>
      </div>
      <ul className="divide-y divide-border">
        {enquiries.map((enquiry) => (
          <li key={enquiry.id}>
            <button
              type="button"
              onClick={() => onSelect(enquiry)}
              className="grid w-full grid-cols-1 gap-2 px-5 py-4 text-left transition hover:bg-white/[0.03] lg:grid-cols-[1.4fr_1.2fr_0.9fr_0.8fr_0.7fr] lg:items-center lg:gap-4"
            >
              <div className="min-w-0">
                <p className="truncate text-[0.9rem] font-medium text-foreground">{enquiry.full_name}</p>
                <p className="truncate text-[0.72rem] text-muted-foreground">
                  {enquiry.business_name || "—"} · {enquiry.email}
                </p>
              </div>
              <div className="min-w-0">
                <p className="truncate text-[0.8rem] text-foreground">{enquiry.website_type}</p>
                <p className="truncate text-[0.72rem] text-muted-foreground">{enquiry.budget || "Budget not specified"}</p>
              </div>
              <span className="text-[0.78rem] text-muted-foreground">{enquiry.package || "—"}</span>
              <span
                className={cn(
                  "w-fit rounded-full border px-2.5 py-0.5 text-[0.6rem] uppercase tracking-[0.14em]",
                  statusStyles[enquiry.status || "New"],
                )}
              >
                {enquiry.status || "New"}
              </span>
              <span className="text-[0.7rem] text-muted-foreground">{formatDate(enquiry.created_date)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}