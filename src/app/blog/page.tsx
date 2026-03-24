import type { Metadata } from "next";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NewsletterForm } from "@/components/molecules/NewsletterForm";
import { getAllPosts } from "@/lib/posts";
import { BlogList } from "./_components/BlogList";

export const metadata: Metadata = {
  title: "Blog — Antony Omeri",
  description:
    "Essays and insights on fintech infrastructure, AI, engineering leadership, and building systems that serve people.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  const allTags = Array.from(
    new Set(posts.flatMap((p) => p.tags))
  ).sort();

  return (
    <>
      <Nav />
      <main id="main">
        <section className="py-16 md:py-24" data-testid="section-blog-page">
          <Container>
            <SectionHeading as="h1" className="mb-4">
              Blog
            </SectionHeading>
            <p
              className="text-base mb-12 max-w-[640px]"
              style={{
                fontFamily: "var(--font-body)",
                color: "var(--color-text-muted)",
              }}
            >
              Essays on fintech infrastructure, AI, engineering leadership, and
              building systems that serve people.
            </p>

            <BlogList posts={posts} allTags={allTags} />

            <div className="mt-16 mb-16" style={{ borderTop: "1px solid var(--color-border)" }} />

            <NewsletterForm />
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
