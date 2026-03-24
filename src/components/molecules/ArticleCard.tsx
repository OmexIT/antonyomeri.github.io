import Link from "next/link";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  title: string;
  excerpt?: string;
  tags: string[];
  date: string;
  readTime: string;
  slug: string;
  className?: string;
}

export function ArticleCard({
  title,
  excerpt,
  tags,
  date,
  readTime,
  slug,
  className,
}: ArticleCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      className={cn(
        "block p-6 rounded-lg transition-all duration-150 ease-out group",
        className
      )}
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        textDecoration: "none",
      }}
      data-testid={`article-card-${slug}`}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
      }}
    >
      <div className="flex items-center gap-3 mb-3 flex-wrap">
        <span
          className="text-xs"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-text-subtle)",
          }}
        >
          {date}
        </span>
        <span
          className="text-xs"
          style={{ color: "var(--color-text-subtle)" }}
          aria-hidden="true"
        >
          ·
        </span>
        <span
          className="text-xs"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-text-subtle)",
          }}
        >
          {readTime}
        </span>
      </div>

      <h3
        className="text-[1.5rem] leading-[1.3] font-medium mb-3 transition-colors duration-150"
        style={{
          fontFamily: "var(--font-body)",
          color: "var(--color-text)",
        }}
      >
        {title}
      </h3>

      {excerpt && (
        <p
          className="text-sm leading-relaxed mb-4"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-text-muted)",
          }}
        >
          {excerpt}
        </p>
      )}

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} variant="topic">
              {tag}
            </Tag>
          ))}
        </div>
      )}
    </Link>
  );
}
