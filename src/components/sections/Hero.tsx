'use client';

import { motion } from 'framer-motion';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { Button } from '@/components/ui/Button';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function Hero() {
  return (
    <section
      id="hero"
      data-testid="section-hero"
      className="w-full flex flex-col items-center justify-center py-32 md:py-40"
      style={{ backgroundColor: 'var(--color-bg)' }}
    >
      {/* Centered content stack */}
      <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-12 flex flex-col items-center text-center gap-8">

        {/* Name */}
        <motion.p
          className="font-[family-name:var(--font-body)] text-sm uppercase tracking-[0.2em] text-[var(--color-text-muted)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0 }}
        >
          Antony Omeri
        </motion.p>

        {/* Tagline */}
        <div
          className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] font-light text-[var(--color-text)] max-w-[900px]"
          aria-label="I design payment systems people depend on and never see."
        >
          <AnimatedText
            text="I design payment systems"
            className="block"
            staggerDelay={30}
            startDelay={50}
          />
          <span className="block mt-1">
            <AnimatedText
              text="people depend on and"
              className="inline"
              staggerDelay={30}
              startDelay={200}
            />
            {' '}
            <span className="relative inline-block">
              <AnimatedText
                text="never see."
                className="inline"
                staggerDelay={30}
                startDelay={350}
              />
              <motion.span
                aria-hidden="true"
                className="absolute left-0 bottom-[-4px] h-[2px] rounded-full"
                style={{ backgroundColor: 'var(--color-accent)' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.4, delay: 0.45, ease: 'easeOut' }}
              />
            </span>
          </span>
        </div>

        {/* Subtitle */}
        <motion.p
          className="font-[family-name:var(--font-body)] text-lg md:text-xl text-[var(--color-text-muted)] max-w-[700px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.35 }}
        >
          Engineering Leader · Fintech Architect · Nairobi
        </motion.p>

        {/* Description */}
        <motion.p
          className="font-[family-name:var(--font-body)] text-base text-[var(--color-text-muted)] max-w-[600px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
        >
          15+ years building wallets, payment switches, and transaction platforms across East Africa.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.45 }}
        >
          <Button
            variant="primary"
            size="md"
            onClick={() => scrollToSection('about-work')}
            data-testid="button-view-work"
          >
            View Work
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => scrollToSection('contact')}
            data-testid="button-get-in-touch"
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
