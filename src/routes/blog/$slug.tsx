import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Calendar, Clock, BookOpen, Share2, CheckCircle2, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useReveal } from "@/hooks/use-reveal";
import { BLOG_POSTS, PERSONAL_INFO } from "@/data/portfolio-data";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) {
      throw notFound();
    }
    const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === params.slug);
    const nextPost =
      currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : BLOG_POSTS[0];

    return { post, nextPost };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.post) {
      return { meta: [{ title: "Artikel Tidak Ditemukan" }] };
    }
    return {
      meta: [
        { title: `${loaderData.post.title} | Chandra Apriyanto` },
        { name: "description", content: loaderData.post.description },
        { property: "og:title", content: loaderData.post.title },
        { property: "og:description", content: loaderData.post.description },
        { property: "og:type", content: "article" },
      ],
    };
  },
  component: BlogDetailPage,
});

function BlogDetailPage() {
  useReveal();
  const { post, nextPost } = Route.useLoaderData();

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Tautan artikel disalin ke clipboard");
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      {/* ── BACK BUTTON ────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 font-mono text-xs text-paper-muted hover:text-paper transition-colors duration-150"
        >
          <ArrowLeft className="size-4 text-muted-ink" strokeWidth={1.5} />
          <span>Kembali ke daftar tulisan</span>
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex h-8 items-center gap-1.5 px-3 rounded-lg border border-paper/[0.08] bg-ink-soft text-xs font-mono text-paper-muted hover:text-paper hover:bg-ink-raised transition-colors duration-150"
        >
          <Share2 className="size-3.5 text-muted-ink" strokeWidth={1.5} />
          <span>Bagikan</span>
        </button>
      </div>

      {/* ── ARTICLE HEADER ──────────────────────────────────────────────────── */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-ink tabular-nums">
          <span className="text-ember font-medium px-2.5 py-0.5 rounded-md bg-ink-soft border border-paper/[0.08]">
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

        <h1 className="font-display font-medium text-2xl sm:text-4xl text-paper tracking-tight leading-[1.15]">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-paper-muted leading-relaxed">
          {post.description}
        </p>
      </header>

      {/* ── TABLE OF CONTENTS ───────────────────────────────────────────────── */}
      {post.content.tableOfContents.length > 0 && (
        <nav className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2.5" aria-label="Daftar bahasan">
          <div className="font-mono text-xs text-paper font-medium flex items-center gap-2">
            <BookOpen className="size-4 text-muted-ink" strokeWidth={1.5} />
            <span>Daftar bahasan</span>
          </div>
          <ul className="space-y-1 font-mono text-xs text-paper-muted">
            {post.content.tableOfContents.map((toc) => (
              <li key={toc.id}>
                <a
                  href={`#${toc.id}`}
                  className="hover:text-paper transition-colors duration-150 block py-0.5"
                >
                  {toc.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* ── ARTICLE BODY CONTENT ────────────────────────────────────────────── */}
      <div className="space-y-10 text-paper font-sans text-sm sm:text-base leading-relaxed">
        {/* Intro */}
        <p className="text-paper/95 p-5 rounded-xl bg-ink-soft border border-paper/[0.08] leading-relaxed">
          {post.content.intro}
        </p>

        {/* Sections */}
        {post.content.sections.map((section) => (
          <section key={section.id} id={section.id} className="reveal space-y-3 pt-2">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper tracking-tight">
              {section.heading}
            </h2>
            <p className="text-paper-muted leading-relaxed">
              {section.body}
            </p>

            {section.codeSnippet && (
              <div className="rounded-xl overflow-hidden border border-paper/[0.08] bg-ink-soft my-4 font-mono text-xs">
                <div className="px-4 py-2 bg-ink-raised border-b border-paper/[0.08] flex items-center justify-between text-xs text-muted-ink">
                  <span>{section.codeSnippet.language}</span>
                  <span>Cuplikan kode</span>
                </div>
                <pre className="p-4 overflow-x-auto text-paper">
                  <code>{section.codeSnippet.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}

        {/* Key Takeaways */}
        {post.content.takeaways && post.content.takeaways.length > 0 && (
          <div className="reveal p-6 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-3 my-6">
            <div className="font-mono text-xs text-ember font-medium">
              Poin kunci &amp; kesimpulan
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-paper/90">
              {post.content.takeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="size-4 text-turf shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* ── AUTHOR BIO CARD ─────────────────────────────────────────────────── */}
      <div className="reveal p-6 rounded-xl border border-paper/[0.08] bg-ink-soft flex flex-col sm:flex-row items-center gap-5">
        <img
          src={PERSONAL_INFO.portraitImage}
          alt={PERSONAL_INFO.name}
          className="size-16 rounded-full object-cover object-top border border-paper/[0.08] shrink-0"
        />
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="font-display font-medium text-base text-paper">Ditulis oleh {PERSONAL_INFO.name}</div>
          <p className="text-xs text-paper-muted leading-relaxed">
            Fullstack Developer lulusan D4 RPL POLINDRA. Berfokus pada backend Laravel, REST API, dan optimasi basis data PostgreSQL/MySQL.
          </p>
          <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-4 text-xs font-mono text-muted-ink">
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper transition-colors duration-150 inline-flex items-center gap-1.5"
            >
              <MessageCircle className="size-3.5 text-turf" strokeWidth={1.5} />
              <span>Diskusikan topik ini via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── NEXT ARTICLE LINK ───────────────────────────────────────────────── */}
      {nextPost && (
        <div className="reveal pt-6 border-t border-paper/[0.08]">
          <Link
            to="/blog/$slug"
            params={{ slug: nextPost.slug }}
            className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16] transition-colors duration-150 flex items-center justify-between group"
          >
            <div>
              <div className="font-mono text-xs text-muted-ink">Artikel selanjutnya</div>
              <div className="font-display font-medium text-base text-paper group-hover:text-ember transition-colors duration-150">
                {nextPost.title}
              </div>
            </div>
            <ArrowRight className="size-4 text-muted-ink group-hover:text-paper transition-colors duration-150 shrink-0 ml-4" strokeWidth={1.5} />
          </Link>
        </div>
      )}
    </div>
  );
}
