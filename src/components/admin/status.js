export const STATUSES = ["New", "Contacted", "In Progress", "Completed"];

export const statusStyles = {
  New: "border-[#D6B889]/40 bg-[#D6B889]/10 text-[#D6B889]",
  Contacted: "border-sky-400/40 bg-sky-400/10 text-sky-300",
  "In Progress": "border-violet-400/40 bg-violet-400/10 text-violet-300",
  Completed: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
};

export function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}