import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found — Antony Omeri" };
  }

  return {
    title: `${post.title} — Antony Omeri`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <Nav />
      <main id="main">
        <article className="py-16 md:py-24" data-testid={`article-${slug}`}>
          <Container narrow>
            {/* Back link */}
            <a
              href="/blog"
              className="inline-flex items-center gap-2 text-sm mb-12 transition-colors duration-150"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-muted)",
                textDecoration: "none",
              }}
            >
              &larr; Blog
            </a>

            {/* Article header */}
            <header className="mb-12">
              <div
                className="flex flex-wrap items-center gap-3 mb-6"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-text-subtle)",
                }}
              >
                <time
                  dateTime={post.date}
                  className="text-sm"
                >
                  {formattedDate}
                </time>
                <span className="text-sm" aria-hidden="true">
                  ·
                </span>
                <span className="text-sm">{post.readTime}</span>
              </div>

              <h1
                className="text-[clamp(2rem,5vw,3rem)] leading-[1.15] font-normal mb-6"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                }}
              >
                {post.title}
              </h1>

              {post.excerpt && (
                <p
                  className="text-lg leading-relaxed mb-8"
                  style={{
                    fontFamily: "var(--font-body)",
                    color: "var(--color-text-muted)",
                  }}
                >
                  {post.excerpt}
                </p>
              )}

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Tag key={tag} variant="topic">
                    {tag}
                  </Tag>
                ))}
              </div>
            </header>

            <div style={{ borderTop: "1px solid var(--color-border)" }} className="mb-12" />

            {/* MDX content */}
            <div
              className="prose-article"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text)",
              }}
            >
              <MDXRemote source={post.content} />
            </div>

            <div style={{ borderTop: "1px solid var(--color-border)" }} className="mt-16 mb-16" />

            {/* Newsletter CTA */}
            <section aria-labelledby="newsletter-heading">
              <h2
                id="newsletter-heading"
                className="text-xl font-normal mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                }}
              >
                Stay in the loop
              </h2>
              <p
                className="text-sm mb-6"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-text-muted)",
                }}
              >
                Essays on fintech, AI, and engineering leadership — when
                they&apos;re ready.
              </p>
              <NewsletterForm />
            </section>
          </Container>
        </article>
      </main>
      <Footer />
    </>
  );
}
