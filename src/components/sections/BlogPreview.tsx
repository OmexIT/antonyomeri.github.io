'use client';

import { Section } from '@/components/layout/Section';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArticleCard } from '@/components/molecules/ArticleCard';
import { NewsletterForm } from '@/components/molecules/NewsletterForm';

interface Article {
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  readTime: string;
  slug: string;
}

const latestArticles: Article[] = [
  {
    title: 'Why Payment Systems Fail at the Last Mile — and How to Fix It',
    excerpt:
      'The infrastructure gap that keeps financial services from reaching the people who need them most.',
    tags: ['Fintech', 'Systems Design'],
    date: 'Oct 2025',
    readTime: '8 min read',
    slug: 'why-payment-systems-fail-at-the-last-mile',
  },
  {
    title: 'Temporal Workflows vs. Saga Patterns: What I Learned Building for Africa',
    excerpt:
      'A deep comparison of orchestration approaches — with hard lessons from production systems.',
    tags: ['Fintech', 'AI'],
    date: 'Sep 2025',
    readTime: '12 min read',
    slug: 'temporal-workflows-vs-saga-patterns',
  },
  {
    title: 'The Engineer Who Waits for Perfect Requirements Will Wait Forever',
    excerpt:
      'High-agency engineering means moving through ambiguity, not waiting for it to clear.',
    tags: ['Leadership'],
    date: 'Aug 2025',
    readTime: '6 min read',
    slug: 'the-engineer-who-waits-for-perfect-requirements',
  },
];

export function BlogPreview() {
  return (
    <Section id="blog">
      <div data-testid="section-blog">
        <Container>
          <SectionHeading
            as="h2"
            data-testid="heading-blog"
            className="mb-10"
          >
            Blog
          </SectionHeading>

          {/* Article grid — 3 columns desktop, 1 column mobile */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {latestArticles.map((article) => (
              <ArticleCard
                key={article.slug}
                title={article.title}
                excerpt={article.excerpt}
                tags={article.tags}
                date={article.date}
                readTime={article.readTime}
                slug={article.slug}
              />
            ))}
          </div>

          {/* View all link */}
          <div className="mb-16">
            <a
              href="/blog"
              className="text-sm font-medium transition-colors duration-150"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-accent)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--color-accent-hover)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = 'var(--color-accent)';
              }}
            >
              View all posts →
            </a>
          </div>

          {/* Newsletter form */}
          <NewsletterForm />
        </Container>
      </div>
    </Section>
  );
}
