import { cn } from "@/lib/utils";
import { Eyebrow } from "./bits";

export default function SectionHeading({ eyebrow, title, description, align = "left", className }) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-5 font-heading text-3xl leading-[1.15] text-foreground sm:text-4xl lg:text-[2.9rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-[0.98rem] leading-[1.75] text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}