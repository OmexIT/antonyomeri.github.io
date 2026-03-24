'use client';

import { Section } from '@/components/layout/Section';
import { Container } from '@/components/ui/Container';
import { ContactPath } from '@/components/molecules/ContactPath';

const contactPaths = [
  {
    title: 'For Work',
    description: 'Senior engineering leadership, advisory, fractional CTIO, or co-founding opportunities',
    link: {
      label: 'antonyomeri@gmail.com',
      href: 'mailto:antonyomeri@gmail.com',
    },
  },
  {
    title: 'For Conversation',
    description: 'Fintech, AI, systems thinking, faith and work',
    link: {
      label: 'Connect on LinkedIn',
      href: 'https://linkedin.com/in/aomeri',
    },
  },
] as const;

export function Contact() {
  return (
    <Section id="contact">
      <div data-testid="section-contact">
        <Container>
          {/* Headline — serif italic */}
          <h2
            className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,4vw,2.5rem)] italic font-light text-[var(--color-text)] leading-[1.3] mb-16 max-w-[800px]"
            data-testid="heading-contact"
          >
            Let&apos;s talk.
          </h2>

          {/* 2-column contact path grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[800px]">
            {contactPaths.map((path) => (
              <ContactPath
                key={path.title}
                title={path.title}
                description={path.description}
                link={path.link}
              />
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
