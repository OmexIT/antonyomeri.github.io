"use client";

import { cn } from "@/lib/utils";

interface TagProps {
  variant?: "tech" | "topic";
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
  className?: string;
}

export function Tag({
  variant = "tech",
  children,
  onClick,
  active = false,
  className,
}: TagProps) {
  const text = typeof children === "string" ? children : "";
  const testId = `tag-${text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`;

  const isTech = variant === "tech";
  const isInteractive = !!onClick;

  const baseStyle: React.CSSProperties = {
    fontFamily: "var(--font-mono)",
  };

  const techStyle: React.CSSProperties = {
    ...baseStyle,
    backgroundColor: "var(--color-highlight-muted)",
    color: "var(--color-highlight)",
  };

  const topicStyle: React.CSSProperties = {
    ...baseStyle,
    backgroundColor: active ? "var(--color-accent-muted)" : "var(--color-surface)",
    color: active ? "var(--color-accent)" : "var(--color-text-muted)",
    borderColor: active ? "var(--color-accent)" : "var(--color-border)",
  };

  const classes = cn(
    "inline-flex items-center px-3 py-1 rounded-sm text-xs",
    "border",
    isTech ? "border-transparent" : "border-[var(--color-border)]",
    isInteractive && "cursor-pointer transition-all duration-150 ease-out",
    className
  );

  const style = isTech ? techStyle : topicStyle;

  if (isInteractive) {
    return (
      <button
        type="button"
        className={classes}
        style={style}
        onClick={onClick}
        data-testid={testId}
        aria-pressed={active}
        onMouseEnter={(e) => {
          if (!isTech && !active) {
            e.currentTarget.style.borderColor = "var(--color-accent)";
            e.currentTarget.style.color = "var(--color-accent)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isTech && !active) {
            e.currentTarget.style.borderColor = "var(--color-border)";
            e.currentTarget.style.color = "var(--color-text-muted)";
          }
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <span className={classes} style={style} data-testid={testId}>
      {children}
    </span>
  );
}
