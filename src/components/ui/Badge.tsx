import { cn } from "@/lib/utils";

interface BadgeProps {
  status: "shipped" | "active" | "planned" | "complete" | "internal";
  children: React.ReactNode;
  className?: string;
}

const statusStyles: Record<BadgeProps["status"], React.CSSProperties> = {
  shipped: {
    backgroundColor: "rgba(52, 211, 153, 0.15)",
    color: "var(--color-status-shipped)",
  },
  active: {
    backgroundColor: "rgba(74, 158, 255, 0.15)",
    color: "var(--color-status-active)",
  },
  planned: {
    backgroundColor: "rgba(201, 168, 76, 0.15)",
    color: "var(--color-status-planned)",
  },
  complete: {
    backgroundColor: "rgba(167, 139, 250, 0.15)",
    color: "var(--color-status-complete)",
  },
  internal: {
    backgroundColor: "rgba(122, 120, 112, 0.15)",
    color: "var(--color-status-internal)",
  },
};

export function Badge({ status, children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-sm",
        "text-xs font-medium uppercase tracking-wider",
        className
      )}
      style={{
        fontFamily: "var(--font-mono)",
        letterSpacing: "0.04em",
        ...statusStyles[status],
      }}
      data-testid={`badge-${status}`}
    >
      <span aria-hidden="true">&#9679;</span>
      {children}
    </span>
  );
}
