"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  staggerDelay?: number;
  startDelay?: number;
}

export function AnimatedText({
  text,
  className,
  staggerDelay = 40,
  startDelay = 0,
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <span
      className={cn("inline", className)}
      data-testid="animated-text"
      aria-label={text}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block mr-[0.25em]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
            delay: startDelay / 1000 + (index * staggerDelay) / 1000,
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
