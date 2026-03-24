import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3";
  accent?: boolean;
  italic?: boolean;
  className?: string;
  id?: string;
}

export function SectionHeading({
  children,
  as: Tag = "h2",
  accent = false,
  italic = false,
  className,
  id,
}: SectionHeadingProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "text-[2.5rem] leading-[1.15] tracking-[-0.01em] font-normal",
        accent && "italic",
        italic && "italic",
        className
      )}
      style={{
        fontFamily: "var(--font-display)",
        color: accent ? "var(--color-accent)" : "var(--color-text)",
      }}
      data-testid={id ? `heading-${id}` : undefined}
    >
      {children}
    </Tag>
  );
}
