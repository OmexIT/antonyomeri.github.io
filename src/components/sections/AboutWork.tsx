'use client';

import { Section } from '@/components/layout/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatBlock } from '@/components/molecules/StatBlock';
import { Tag } from '@/components/ui/Tag';

interface Role {
  title: string;
  company: string;
  dates: string;
  description: string;
  tags: string[];
}

const roles: Role[] = [
  {
    title: 'Head of Engineering & Innovation',
    company: 'Kifiya Financial Technology',
    dates: 'Apr 2024 – Present',
    description:
      'Architecting fintech backend platforms — wallets, payments, transaction services. High-concurrency systems where reliability is someone\'s paycheck, a merchant\'s float, a family\'s remittance.',
    tags: ['Java', 'Spring Boot', 'Temporal', 'PostgreSQL', 'AWS', 'RabbitMQ', 'Redis'],
  },
  {
    title: 'Engineering Manager → Senior Engineering Manager',
    company: 'Ezra',
    dates: 'Aug 2018 – Mar 2024',
    description:
      'Led engineering from team lead to senior manager across 6 years. Owned architecture direction, delivery execution, CVM, A/B testing, re-platforming, and partner integrations across development, QA, and operations.',
    tags: ['Java', 'Clojure', 'Python', 'Kubernetes', 'Apache Kafka', 'AWS'],
  },
  {
    title: 'Software Engineer',
    company: 'JUMO',
    dates: 'May 2017 – Aug 2018',
    description:
      'Developed core platform components and partner system integrations for financial services at scale. Guided architectural and technical stack decisions for a rapidly growing lending platform.',
    tags: ['Java', 'Spring Boot', 'AWS'],
  },
  {
    title: 'Senior VAS Engineer',
    company: 'MO-DE',
    dates: 'Feb 2013 – Apr 2016',
    description:
      'Where it started. Designed scalable mobile wallet solutions and built reliable payment systems with ISO 8583 and JPOS. The protocol that defined a generation of payment systems — and taught me what good design looks like.',
    tags: ['Java', 'ISO 8583', 'JPOS', 'Mobile Wallets'],
  },
];

const stats = [
  { value: '15+', label: 'Years in fintech infrastructure' },
  { value: '3+', label: 'Countries of platform deployment' },
] as const;

export function AboutWork() {
  return (
    <Section id="about-work">
      <div data-testid="section-about-work">
        <Container>
          {/* About: pull quote + narrative */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start mb-20">

            {/* Left column — pull quote */}
            <div className="w-full lg:w-[40%] flex-shrink-0">
              <blockquote
                className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,3vw,2rem)] italic leading-[1.4] text-[var(--color-accent)]"
              >
                "Most engineering problems are clarity problems. The code is the easy part."
              </blockquote>
            </div>

            {/* Right column — narrative */}
            <div className="w-full lg:w-[55%] flex flex-col gap-5">
              <p className="font-[family-name:var(--font-body)] text-base text-[var(--color-text)] leading-relaxed">
                For over 15 years, Antony Omeri has built the kind of infrastructure that never makes headlines — but without which nothing works. Payment switches. Digital wallets. Ledger systems. The plumbing of financial inclusion.
              </p>
              <p className="font-[family-name:var(--font-body)] text-base text-[var(--color-text)] leading-relaxed">
                He has operated as a hands-on architect and engineering leader across fintech ventures in Kenya, Ethiopia, and beyond — owning outcomes from whiteboard to production. Currently Head of Engineering &amp; Innovation at Kifiya Financial Technology, leading wallet, payment, and transaction platforms.
              </p>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex gap-12 mb-20">
            {stats.map((stat) => (
              <StatBlock
                key={stat.value}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>

          {/* Work section heading */}
          <SectionHeading
            as="h2"
            data-testid="heading-work"
            className="mb-10"
          >
            Career
          </SectionHeading>

          {/* Role cards — clean, no timeline spine */}
          <div className="flex flex-col gap-6">
            {roles.map((role) => (
              <div
                key={`${role.company}-${role.dates}`}
                className="p-8 rounded-lg"
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="mb-4">
                  <h3
                    className="text-lg font-medium mb-1"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}
                  >
                    {role.title}
                  </h3>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-sm"
                      style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)' }}
                    >
                      {role.company}
                    </span>
                    <span className="text-sm" style={{ color: 'var(--color-text-subtle)' }}>
                      {role.dates}
                    </span>
                  </div>
                </div>

                <p
                  className="text-base leading-relaxed mb-5"
                  style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text)' }}
                >
                  {role.description}
                </p>

                {role.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <Tag key={tag} variant="tech">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* How I work one-liner */}
          <p
            className="mt-12 text-base italic text-center"
            style={{ fontFamily: 'var(--font-body)', color: 'var(--color-text-muted)' }}
          >
            I find the constraint — technical, organizational, or strategic — and remove it.
          </p>
        </Container>
      </div>
    </Section>
  );
}
