"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FormState = "idle" | "loading" | "success" | "error";
type ErrorVariant = "invalid" | "server" | "duplicate";

interface NewsletterFormProps {
  className?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const errorMessages: Record<ErrorVariant, string> = {
  invalid: "Please enter a valid email address.",
  server: "Something went wrong. Please try again.",
  duplicate: "You're already subscribed!",
};

export function NewsletterForm({ className }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorVariant, setErrorVariant] = useState<ErrorVariant>("server");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isValidEmail(email)) {
      setErrorVariant("invalid");
      setState("error");
      return;
    }

    setState("loading");

    try {
      // Placeholder — replace with actual subscription endpoint
      await new Promise<void>((resolve, reject) => {
        setTimeout(() => {
          if (email.includes("test")) {
            reject(new Error("duplicate"));
          } else {
            resolve();
          }
        }, 1000);
      });
      setState("success");
      setEmail("");
    } catch (err) {
      const message = err instanceof Error ? err.message : "server";
      setErrorVariant(message === "duplicate" ? "duplicate" : "server");
      setState("error");
    }
  }

  return (
    <div className={cn("w-full", className)} data-testid="newsletter-form">
      <p
        className="text-base font-medium mb-4"
        style={{ fontFamily: "var(--font-body)", color: "var(--color-text)" }}
      >
        One insight, when it&apos;s ready. No filler.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3"
        noValidate
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "error") setState("idle");
          }}
          placeholder="your@email.com"
          disabled={state === "loading" || state === "success"}
          className="flex-1 px-4 py-3 rounded-md text-base outline-none transition-all duration-150"
          style={{
            backgroundColor: "var(--color-surface)",
            border: `1px solid ${state === "error" ? "rgba(239, 68, 68, 0.6)" : "var(--color-border)"}`,
            color: "var(--color-text)",
            fontFamily: "var(--font-body)",
          }}
          onFocus={(e) => {
            if (state !== "error") {
              e.currentTarget.style.borderColor = "var(--color-accent)";
            }
          }}
          onBlur={(e) => {
            if (state !== "error") {
              e.currentTarget.style.borderColor = "var(--color-border)";
            }
          }}
          data-testid="newsletter-input"
          aria-label="Email address"
          aria-describedby={state === "error" || state === "success" ? "newsletter-message" : undefined}
        />
        <Button
          variant="primary"
          size="md"
          loading={state === "loading"}
          disabled={state === "success"}
          data-testid="newsletter-submit"
        >
          Subscribe
        </Button>
      </form>

      {(state === "success" || state === "error") && (
        <p
          id="newsletter-message"
          className="mt-3 text-sm"
          style={{
            fontFamily: "var(--font-body)",
            color:
              state === "success"
                ? "var(--color-status-shipped)"
                : "rgba(239, 68, 68, 0.9)",
          }}
          role={state === "error" ? "alert" : "status"}
          data-testid="newsletter-message"
        >
          {state === "success"
            ? "You're in. Watch your inbox."
            : errorMessages[errorVariant]}
        </p>
      )}
    </div>
  );
}
