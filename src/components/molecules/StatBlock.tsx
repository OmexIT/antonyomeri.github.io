"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatBlockProps {
  value: string;
  label: string;
  className?: string;
}

function parseNumericValue(value: string): { number: number | null; suffix: string } {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { number: null, suffix: value };
  return { number: parseFloat(match[1]), suffix: match[2] };
}

function useCountUp(target: number | null, isInView: boolean, duration = 1500) {
  const [count, setCount] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!isInView || target === null || startedRef.current) return;
    startedRef.current = true;

    const numericTarget = target;
    const startTime = performance.now();
    const isDecimal = numericTarget % 1 !== 0;

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numericTarget;
      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  return count;
}

export function StatBlock({ value, label, className }: StatBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const { number, suffix } = parseNumericValue(value);
  const count = useCountUp(number, isInView);

  const testId = `stat-${value
    .toLowerCase()
    .replace(/\+/g, "-plus")
    .replace(/∞/, "infinity")
    .replace(/\./g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")}`;

  const displayValue =
    number !== null
      ? `${count}${suffix}`
      : value;

  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)} data-testid={testId}>
      <span
        className="text-[3rem] leading-none"
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--color-accent)",
        }}
      >
        {displayValue}
      </span>
      <span
        className="text-sm leading-snug"
        style={{
          fontFamily: "var(--font-body)",
          color: "var(--color-text-muted)",
        }}
      >
        {label}
      </span>
    </div>
  );
}
