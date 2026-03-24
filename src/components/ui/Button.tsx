import { cn } from "@/lib/utils";

interface ButtonProps {
  variant: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  className?: string;
  "data-testid"?: string;
}

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const variantClasses = {
  primary: [
    "inline-flex items-center justify-center gap-2",
    "rounded-md font-medium",
    "transition-all duration-150 ease-out",
    "cursor-pointer select-none",
  ]
    .join(" ")
    .trim(),
  secondary: [
    "inline-flex items-center justify-center gap-2",
    "rounded-md font-medium",
    "transition-all duration-150 ease-out",
    "cursor-pointer select-none",
  ]
    .join(" ")
    .trim(),
  ghost: [
    "inline-flex items-center justify-center gap-2",
    "rounded-md font-medium",
    "transition-all duration-150 ease-out",
    "cursor-pointer select-none",
  ]
    .join(" ")
    .trim(),
};

function Spinner() {
  return (
    <svg
      className="animate-spin h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

export function Button({
  variant,
  size = "md",
  href,
  onClick,
  disabled = false,
  loading = false,
  children,
  className,
  "data-testid": testId,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const primaryStyle: React.CSSProperties = {
    backgroundColor: "var(--color-accent)",
    color: "var(--color-bg)",
    fontFamily: "var(--font-body)",
  };

  const primaryHoverStyle = `
    [&.variant-primary]:hover:bg-[var(--color-accent-hover)]
    [&.variant-primary]:hover:shadow-[0_0_20px_rgba(201,168,76,0.15)]
  `;

  const computedStyle: React.CSSProperties =
    variant === "primary"
      ? primaryStyle
      : variant === "secondary"
        ? {
            border: "1px solid var(--color-border)",
            color: "var(--color-text)",
            fontFamily: "var(--font-body)",
            backgroundColor: "transparent",
          }
        : {
            color: "var(--color-text-muted)",
            fontFamily: "var(--font-body)",
            backgroundColor: "transparent",
          };

  const classes = cn(
    variantClasses[variant],
    sizeClasses[size],
    variant === "primary" && "variant-primary",
    variant === "secondary" && "variant-secondary",
    variant === "ghost" && "variant-ghost",
    isDisabled && "opacity-50 cursor-not-allowed pointer-events-none",
    loading && "opacity-70 cursor-wait",
    className
  );

  const sharedProps = {
    className: classes,
    style: computedStyle,
    "data-testid": testId,
  };

  const content = (
    <>
      {loading && <Spinner />}
      {children}
    </>
  );

  if (href && !isDisabled) {
    return (
      <a href={href} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isDisabled}
      {...sharedProps}
      onMouseEnter={(e) => {
        if (isDisabled) return;
        const el = e.currentTarget;
        if (variant === "primary") {
          el.style.backgroundColor = "var(--color-accent-hover)";
          el.style.boxShadow = "0 0 20px rgba(201,168,76,0.15)";
        } else if (variant === "secondary") {
          el.style.borderColor = "var(--color-accent)";
          el.style.color = "var(--color-accent)";
        } else if (variant === "ghost") {
          el.style.color = "var(--color-accent)";
        }
      }}
      onMouseLeave={(e) => {
        if (isDisabled) return;
        const el = e.currentTarget;
        if (variant === "primary") {
          el.style.backgroundColor = "var(--color-accent)";
          el.style.boxShadow = "";
        } else if (variant === "secondary") {
          el.style.borderColor = "var(--color-border)";
          el.style.color = "var(--color-text)";
        } else if (variant === "ghost") {
          el.style.color = "var(--color-text-muted)";
        }
      }}
    >
      {content}
    </button>
  );
}
