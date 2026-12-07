import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-primary",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-primary/50" />
      {children}
    </span>
  );
}

export function GoldButton({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition duration-300 hover:bg-[#e7cda3] hover:shadow-[0_0_50px_-10px_rgba(214,184,137,0.65)] disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function GhostButton({ children, className, ...props }) {
  return (
    <button
      {...props}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-sm border border-primary/30 px-7 py-3.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground transition duration-300 hover:border-primary/70 hover:bg-primary/10",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function GoldRule({ className }) {
  return <div aria-hidden className={cn("hairline w-full", className)} />;
}