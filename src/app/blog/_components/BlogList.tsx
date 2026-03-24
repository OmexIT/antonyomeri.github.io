"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/molecules/ArticleCard";
import { Tag } from "@/components/ui/Tag";
import type { Post } from "@/lib/posts";

interface BlogListProps {
  posts: Post[];
  allTags: string[];
}

export function BlogList({ posts, allTags }: BlogListProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const visiblePosts =
    activeTag === null
      ? posts
      : posts.filter((p) => p.tags.includes(activeTag));

  function handleTagClick(tag: string) {
    setActiveTag((prev) => (prev === tag ? null : tag));
  }

  return (
    <>
      <div
        className="flex flex-wrap gap-3 mb-12"
        role="group"
        aria-label="Filter articles by topic"
      >
        {allTags.map((tag) => (
          <Tag
            key={tag}
            variant="topic"
            active={activeTag === tag}
            onClick={() => handleTagClick(tag)}
            data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {tag}
          </Tag>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {visiblePosts.map((post) => (
          <ArticleCard
            key={post.slug}
            title={post.title}
            excerpt={post.excerpt}
            tags={post.tags}
            date={new Date(post.date).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
            readTime={post.readTime}
            slug={post.slug}
          />
        ))}
      </div>

      {visiblePosts.length === 0 && (
        <p
          className="text-center py-16 text-base"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--color-text-muted)",
          }}
        >
          No articles found for this topic.
        </p>
      )}
    </>
  );
}
