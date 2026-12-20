import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/MotionPrimitives";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em]",
            isDark
              ? "border border-mint-brand/30 bg-white/10 text-mint-brand"
              : "border border-teal-brand/20 bg-teal-light/70 text-teal-dark"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-mint-brand" : "bg-teal-brand"
            )}
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.65rem]",
          isDark ? "text-white" : "text-navy-brand"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            isDark ? "text-slate-300" : "text-ink-muted"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
