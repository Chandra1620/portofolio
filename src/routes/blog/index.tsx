import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Clock, Calendar, ArrowUpRight, Tag } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/data/portfolio-data";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Catatan Teknis & Blog | Chandra Apriyanto" },
      {
        name: "description",
        content:
          "Dokumentasi teknis dan artikel arsitektur software: Implementasi algoritma SPK SAW di Laravel, pengamanan webhook payment gateway, dan desain REST API PostgreSQL.",
      },
      { property: "og:title", content: "Catatan Teknis & Blog | Chandra Apriyanto" },
      {
        property: "og:description",
        content:
          "Berbagi pengalaman praktis seputar pengembangan backend Laravel, database relasional PostgreSQL, dan arsitektur sistem web.",
      },
    ],
  }),
  component: BlogCatalogPage,
});

function BlogCatalogPage() {
  useReveal();
  const [selectedTag, setSelectedTag] = useState<string>("Semua");

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    BLOG_POSTS.forEach((p) => p.tags.forEach((t) => tags.add(t)));
    return ["Semua", ...Array.from(tags)];
  }, []);

  const filteredPosts = useMemo(() => {
    if (selectedTag === "Semua") return BLOG_POSTS;
    return BLOG_POSTS.filter((p) => p.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <div className="max-w-2xl">
        <SectionHeading
          as="h1"
          badge="Catatan &amp; dokumentasi"
          title="Tulisan teknis &amp; rekayasa sistem"
          description="Dokumentasi implementasi teknis, analisis sistem dari proyek nyata, serta catatan arsitektur database dan backend."
        />
      </div>

      {/* ── TAGS FILTER ─────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-paper/[0.08]">
        <span className="font-mono text-xs text-muted-ink flex items-center gap-1.5 mr-2">
          <Tag className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Topik
        </span>
        {allTags.map((tag) => {
          const isActive = selectedTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`h-8 px-3 rounded-lg font-mono text-xs transition-colors duration-150 ${
                isActive
                  ? "bg-ember text-ink font-medium"
                  : "bg-ink-soft text-paper-muted hover:text-paper border border-paper/[0.08]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* ── BLOG LIST ───────────────────────────────────────────────────────── */}
      <div className="space-y-5">
        {filteredPosts.map((post, idx) => (
          <article
            key={post.slug}
            className={`reveal reveal-delay-${(idx % 3) + 1} p-6 sm:p-7 rounded-2xl border border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16] transition-colors duration-150 flex flex-col justify-between`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-ink tabular-nums">
                <span className="text-ember font-medium">
                  {post.category}
                </span>
                <span className="text-paper/20">·</span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                  {post.publishedAt}
                </span>
                <span className="text-paper/20">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                  {post.readTime}
                </span>
              </div>

              <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="hover:text-ember transition-colors duration-150"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="text-paper-muted text-sm leading-relaxed max-w-3xl">
                {post.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {post.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-xs px-2 py-0.5 rounded-md bg-ink text-paper-muted border border-paper/[0.06]"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-paper/[0.08] flex items-center justify-between">
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-paper hover:text-ember transition-colors duration-150"
              >
                <BookOpen className="size-4 text-muted-ink" strokeWidth={1.5} />
                <span>Baca artikel lengkap</span>
                <ArrowUpRight className="size-3.5 text-muted-ink" strokeWidth={1.5} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
