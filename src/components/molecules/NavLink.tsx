"use client";

import Link from "next/link";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  "data-testid"?: string;
}

export function NavLink({
  href,
  children,
  active = false,
  onClick,
  "data-testid": testId,
}: NavLinkProps) {
  const section =
    typeof children === "string"
      ? children.toLowerCase()
      : href.replace(/^[#/]/, "");

  const isAnchor = href.startsWith("#");

  const style: React.CSSProperties = {
    fontFamily: "var(--font-body)",
    color: active ? "var(--color-accent)" : "var(--color-text-muted)",
    textDecoration: "none",
  };

  const className =
    "text-sm font-medium transition-colors duration-150 ease-out relative hover:text-[var(--color-accent)]";

  if (isAnchor) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={className}
        style={style}
        data-testid={testId ?? `nav-link-${section}`}
        aria-current={active ? "page" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      className={className}
      style={style}
      data-testid={testId ?? `nav-link-${section}`}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
