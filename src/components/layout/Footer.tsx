"use client";

import { cn } from "@/lib/utils";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn("py-10", className)}
      style={{ borderTop: "1px solid var(--color-border)" }}
      data-testid="footer"
    >
      <div className="mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-6 md:px-10 lg:px-12 max-w-[1200px]">
        <span
          className="font-medium"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-text)",
            fontSize: "1.125rem",
          }}
        >
          Antony Omeri
        </span>

        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/aomeri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors duration-150"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-muted)",
              textDecoration: "none",
            }}
            aria-label="Antony Omeri on LinkedIn"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
            }}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/antonyomeri"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors duration-150"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-muted)",
              textDecoration: "none",
            }}
            aria-label="Antony Omeri on GitHub"
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
            }}
          >
            GitHub
          </a>
        </div>

        <p
          className="text-xs"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-text-subtle)",
          }}
        >
          &copy; 2026 Antony Omeri
        </p>
      </div>
    </footer>
  );
}
