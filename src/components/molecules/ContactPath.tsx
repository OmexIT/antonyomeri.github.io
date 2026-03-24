import { cn } from "@/lib/utils";

interface ContactPathProps {
  title: string;
  description: string;
  link: { label: string; href: string };
  className?: string;
}

export function ContactPath({ title, description, link, className }: ContactPathProps) {
  const testId = `contact-path-${title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`;

  return (
    <div
      className={cn("p-8 rounded-lg transition-all duration-150 ease-out", className)}
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderTop: "2px solid var(--color-accent)",
      }}
      data-testid={testId}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent)";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(201,168,76,0.15)";
        (e.currentTarget as HTMLElement).style.borderTopColor = "var(--color-accent)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
        (e.currentTarget as HTMLElement).style.boxShadow = "";
        (e.currentTarget as HTMLElement).style.borderTopColor = "var(--color-accent)";
      }}
    >
      <h3
        className="text-[1.5rem] leading-[1.3] font-medium mb-3"
        style={{ fontFamily: "var(--font-body)", color: "var(--color-text)" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed mb-6"
        style={{ fontFamily: "var(--font-body)", color: "var(--color-text-muted)" }}
      >
        {description}
      </p>
      <a
        href={link.href}
        className="text-sm font-medium transition-colors duration-150"
        style={{ color: "var(--color-accent)", textDecoration: "none" }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--color-accent-hover)";
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
        }}
      >
        {link.label}
      </a>
    </div>
  );
}
