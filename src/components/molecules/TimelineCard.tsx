import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

interface TimelineCardProps {
  title: string;
  company: string;
  dates: string;
  description: string;
  tags: string[];
  className?: string;
}

export function TimelineCard({
  title,
  company,
  dates,
  description,
  tags,
  className,
}: TimelineCardProps) {
  const testId = `timeline-card-${company.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`;

  return (
    <div
      className={cn(
        "p-8 rounded-lg",
        className
      )}
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderLeft: "3px solid var(--color-accent)",
      }}
      data-testid={testId}
    >
      <div className="mb-4">
        <h3
          className="text-[1.5rem] leading-[1.3] font-medium mb-1"
          style={{ fontFamily: "var(--font-body)", color: "var(--color-text)" }}
        >
          {title}
        </h3>
        <div className="flex items-center gap-3 flex-wrap">
          <span
            className="text-sm leading-snug"
            style={{ fontFamily: "var(--font-body)", color: "var(--color-text-muted)" }}
          >
            {company}
          </span>
          <span
            className="text-sm"
            style={{ color: "var(--color-text-subtle)" }}
          >
            {dates}
          </span>
        </div>
      </div>

      <p
        className="text-base leading-relaxed mb-6"
        style={{ fontFamily: "var(--font-body)", color: "var(--color-text)" }}
      >
        {description}
      </p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} variant="tech">
              {tag}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
}
