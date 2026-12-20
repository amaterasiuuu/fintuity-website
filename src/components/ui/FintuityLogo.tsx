import { cn } from "@/lib/utils";

interface FintuityLogoProps {
  variant?: "dark" | "light";
  className?: string;
  compact?: boolean;
}

export function FintuityLogo({
  variant = "dark",
  className,
  compact = false,
}: FintuityLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? "#FFFFFF" : "#202D4B"}
          fillOpacity={isLight ? 0.12 : 1}
        />
        <rect
          x="0.5"
          y="0.5"
          width="39"
          height="39"
          rx="9.5"
          stroke={isLight ? "#A9DCCB" : "#3B817C"}
          strokeOpacity={isLight ? 0.35 : 0.4}
        />
        {/* Stylized geometric 'F' combined with ascending ledger bars */}
        <path
          d="M11 29V13C11 11.8954 11.8954 11 13 11H28.5"
          stroke={isLight ? "#A9DCCB" : "#A9DCCB"}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 20.5H23"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Ascending growth node */}
        <rect x="20.5" y="24" width="3.5" height="6" rx="1.5" fill="#3B817C" />
        <rect x="26" y="19" width="3.5" height="11" rx="1.5" fill="#A9DCCB" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-extrabold tracking-tight",
            isLight ? "text-white" : "text-navy-brand"
          )}
        >
          Fintuity
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
              isLight ? "text-mint-brand/85" : "text-teal-brand"
            )}
          >
            Finance Partner
          </span>
        )}
      </span>
    </span>
  );
}
