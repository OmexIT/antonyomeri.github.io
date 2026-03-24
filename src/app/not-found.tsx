import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "404 — Antony Omeri",
  description: "This page doesn't exist.",
};

export default function NotFound() {
  return (
    <>
      <Nav />
      <main
        id="main"
        className="flex flex-col flex-1 min-h-[calc(100vh-72px)]"
        data-testid="not-found"
      >
        <Container className="flex flex-col items-center justify-center flex-1 py-32 text-center">
          {/* 404 code in mono gold */}
          <p
            className="text-[clamp(6rem,20vw,12rem)] leading-none font-medium mb-8 select-none"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--color-accent)",
            }}
            aria-hidden="true"
          >
            404
          </p>

          <h1
            className="text-2xl md:text-3xl font-normal mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
            }}
          >
            This page doesn&apos;t exist.
          </h1>

          <p
            className="text-base mb-12"
            style={{
              fontFamily: "var(--font-body)",
              color: "var(--color-text-muted)",
            }}
          >
            But the systems Antony builds do.
          </p>

          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-medium transition-all duration-150"
            style={{
              fontFamily: "var(--font-body)",
              backgroundColor: "var(--color-accent)",
              color: "var(--color-bg)",
              textDecoration: "none",
            }}
            data-testid="not-found-home-link"
          >
            Back to Home
          </a>
        </Container>
      </main>
      <Footer />
    </>
  );
}
