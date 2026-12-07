import { cn } from "@/lib/utils";
import { STATUSES } from "./status";

export default function StatsRow({ enquiries, activeFilter, onFilter }) {
  const counts = STATUSES.reduce((acc, status) => {
    acc[status] = enquiries.filter((e) => (e.status || "New") === status).length;
    return acc;
  }, {});

  const cards = [
    { key: "All", label: "Total enquiries", value: enquiries.length },
    ...STATUSES.map((status) => ({ key: status, label: status, value: counts[status] })),
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      {cards.map((card) => (
        <button
          key={card.key}
          type="button"
          onClick={() => onFilter(card.key)}
          className={cn(
            "rounded-xl border p-4 text-left transition duration-300",
            activeFilter === card.key
              ? "border-primary/60 bg-primary/10"
              : "border-border bg-card hover:border-primary/30",
          )}
        >
          <p className="text-[0.58rem] uppercase tracking-[0.2em] text-muted-foreground">{card.label}</p>
          <p className="mt-2 font-heading text-2xl text-foreground">{card.value}</p>
        </button>
      ))}
    </div>
  );
}