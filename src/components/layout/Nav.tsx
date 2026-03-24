"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { NavLink } from "@/components/molecules/NavLink";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "About", href: "#about-work" },
  { label: "Work", href: "#about-work" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
] as const;

const SECTION_IDS = ["about-work", "blog", "contact"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3, rootMargin: "-72px 0px 0px 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    hamburgerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMobile();

      if (e.key === "Tab") {
        const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable || focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, closeMobile]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
        'a[href], button'
      );
      firstFocusable?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navStyle: React.CSSProperties = {
    height: "72px",
    position: "sticky",
    top: 0,
    zIndex: 50,
    transition: "background-color 300ms ease-in-out, box-shadow 300ms ease-in-out",
    backgroundColor: scrolled ? "var(--color-surface)" : "transparent",
    boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.06)" : "none",
    borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
  };

  return (
    <>
      <nav style={navStyle} data-testid="nav" aria-label="Main navigation">
        <div className="mx-auto flex h-full items-center justify-between px-6 md:px-10 lg:px-12 max-w-[1200px]">
          <a
            href="/"
            className="font-medium text-base tracking-wide"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
              textDecoration: "none",
              fontSize: "1.25rem",
              letterSpacing: "0.01em",
            }}
            aria-label="Antony Omeri — Home"
          >
            Antony Omeri
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = item.href.startsWith("#")
                ? activeSection === sectionId
                : false;
              return (
                <NavLink
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  active={isActive}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-md transition-colors duration-150"
              style={{ color: "var(--color-text-muted)" }}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="nav-mobile-menu"
              data-testid="nav-mobile-toggle"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
              }}
            >
              {mobileOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          id="nav-mobile-menu"
          className="fixed inset-0 flex flex-col"
          style={{
            zIndex: 60,
            backgroundColor: "var(--color-bg)",
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          data-testid="nav-mobile-menu"
        >
          <div
            className="flex items-center justify-between px-6 h-[72px]"
            style={{ borderBottom: "1px solid var(--color-border)" }}
          >
            <a
              href="/"
              className="font-medium"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-text)",
                textDecoration: "none",
                fontSize: "1.25rem",
              }}
              onClick={closeMobile}
            >
              Antony Omeri
            </a>
            <button
              type="button"
              onClick={closeMobile}
              className="p-2 rounded-md transition-colors duration-150"
              style={{ color: "var(--color-text-muted)" }}
              aria-label="Close navigation menu"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "var(--color-text-muted)";
              }}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>

          <nav
            className="flex flex-col items-center justify-center flex-1 gap-8"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = item.href.startsWith("#")
                ? activeSection === sectionId
                : false;
              const isAnchor = item.href.startsWith("#");
              const Tag = isAnchor ? "a" : Link;
              return (
                <Tag
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  onClick={closeMobile}
                  className="text-2xl font-medium transition-colors duration-150"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: isActive ? "var(--color-accent)" : "var(--color-text)",
                    textDecoration: "none",
                  }}
                  data-testid={`nav-link-${item.label.toLowerCase()}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </Tag>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
