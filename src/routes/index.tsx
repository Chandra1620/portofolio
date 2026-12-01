import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  CheckCircle2,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import { useReveal } from "@/hooks/use-reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EngineerProfileCard } from "@/components/editorial/EngineerProfileCard";
import { CapabilitiesMatrix } from "@/components/editorial/CapabilitiesMatrix";
import {
  PERSONAL_INFO,
  HIGHLIGHT_STATS,
  PROJECTS,
  SERVICE_PACKAGES,
  TESTIMONIALS,
  BLOG_POSTS,
} from "@/data/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Chandra Apriyanto | Fullstack Developer & Mobile Developer" },
      {
        name: "description",
        content:
          "Portfolio Chandra Apriyanto — Fullstack Developer & Mobile Developer lulusan D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80) & Founder Pepra Lab. Berpengalaman 8 proyek web & mobile berbasis Laravel, Flutter, React, Vue.js, Supabase, dan PostgreSQL.",
      },
      { property: "og:title", content: "Chandra Apriyanto | Fullstack Developer & Mobile Developer" },
      {
        property: "og:description",
        content:
          "Studi kasus sistem nyata: Portal Berita Cuplik.com, Buwuh.com, SIMPEG Mobile PERUMDAM, SPK SAW UKT POLINDRA, SuperApps MyBTP, dan catatan teknis.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: IndexPage,
});

const TECH_GROUPS = [
  {
    group: "Backend & Data",
    items: ["Laravel", "PHP", "MySQL", "PostgreSQL", "REST API", "Supabase"],
  },
  {
    group: "Frontend Web",
    items: [
      "React",
      "TypeScript",
      "Tailwind",
      "Next.js",
      "Vue.js",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "AJAX",
    ],
  },
  {
    group: "Mobile & Notifikasi",
    items: ["Flutter", "Dart", "Firebase", "OneSignal"],
  },
  {
    group: "Tooling & Keamanan",
    items: ["Git", "RBAC", "Python", "Figma", "Wokwi"],
  },
];

function IndexPage() {
  useReveal();
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const recentArticles = BLOG_POSTS.slice(0, 2);

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* ── HERO SECTION ────────────────────────────────────────────────────── */}
      <section className="pt-10 sm:pt-16 pb-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Text */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-paper-muted">
                <span className="size-2 rounded-full bg-turf shrink-0" />
                <span>{PERSONAL_INFO.availability}</span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-xs text-ember font-medium">
                  Fullstack Developer · Mobile Developer · Founder Pepra Lab
                </p>
                <h1 className="font-display font-medium tracking-[-0.025em] text-4xl sm:text-5xl text-paper leading-[1.08]">
                  Membangun sistem web dan aplikasi mobile yang andal untuk kebutuhan nyata
                </h1>
              </div>

              <p className="text-base sm:text-lg text-paper-muted leading-relaxed max-w-2xl">
                Lulusan D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80) dengan rekam jejak mengerjakan 8 proyek aplikasi web dan mobile sejak 2023. Terbiasa membangun sistem berbasis Laravel, Flutter, dan React dengan REST API, PostgreSQL/MySQL, serta Supabase.
              </p>

              {/* Primary + Secondary Action */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/projects"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-ember px-5 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150 active:scale-[0.98]"
                >
                  Lihat studi kasus proyek
                </Link>

                <a
                  href={PERSONAL_INFO.cvFile}
                  download="Chandra-Apriyanto-CV.pdf"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-paper/[0.08] bg-ink-soft px-5 text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
                >
                  <Download className="size-4 text-muted-ink" strokeWidth={1.5} />
                  <span>Unduh CV</span>
                </a>
              </div>

              {/* Quiet Direct Links */}
              <div className="pt-4 border-t border-paper/[0.08] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-muted-ink">
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-paper-muted hover:text-paper transition-colors duration-150 tabular-nums"
                >
                  <MessageCircle className="size-3.5 text-turf" strokeWidth={1.5} />
                  <span>WhatsApp · {PERSONAL_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-paper transition-colors duration-150"
                >
                  <Mail className="size-3.5" strokeWidth={1.5} />
                  <span>Email</span>
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-paper transition-colors duration-150"
                >
                  <Github className="size-3.5" strokeWidth={1.5} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-paper transition-colors duration-150"
                >
                  <Linkedin className="size-3.5" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Hero Visual: Editorial Profile Frame */}
            <div className="lg:col-span-5">
              <EngineerProfileCard />
            </div>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHT STATS ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-paper/[0.08] rounded-2xl border border-paper/[0.08] bg-ink-soft overflow-hidden">
          {HIGHLIGHT_STATS.map((stat) => (
            <div key={stat.label} className="p-6 flex flex-col justify-between">
              <div className="font-mono font-medium text-2xl sm:text-3xl text-paper tracking-tight tabular-nums">
                {stat.value}
              </div>
              <div className="mt-3">
                <div className="text-sm font-medium text-paper">
                  {stat.label}
                </div>
                <div className="font-mono text-xs text-muted-ink mt-0.5">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CAPABILITIES & ARCHITECTURE MATRIX ──────────────────────────────── */}
      <section className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <CapabilitiesMatrix />
      </section>

      {/* ── FEATURED PROJECTS ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="[&>div]:mb-0">
            <SectionHeading
              badge="Portofolio proyek"
              title="Studi kasus sistem nyata"
              description="8 aplikasi web dan mobile yang dibangun untuk kebutuhan operasional nyata: portal berita Cuplik.com, platform undangan Buwuh.com, SIMPEG Mobile PERUMDAM, dan SPK UKT POLINDRA."
            />
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-paper-muted hover:text-paper transition-colors duration-150 shrink-0 pb-1"
          >
            <span className="tabular-nums">Semua proyek ({PROJECTS.length})</span>
            <ArrowUpRight className="size-4 text-muted-ink" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <div key={project.slug} className="reveal">
              <ProjectCard project={project} featuredLayout={true} />
            </div>
          ))}
        </div>
      </section>

      {/* ── PROFILE & BACKGROUND ────────────────────────────────────────────── */}
      <section className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-paper/[0.08] bg-ink-soft p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs text-ember font-medium block">
              Latar belakang &amp; disiplin kerja
            </span>
            <h2 className="font-display font-medium text-2xl sm:text-3xl text-paper tracking-tight leading-snug">
              Ketelitian diagnosis mekanis dipadukan dengan rekayasa perangkat lunak modern
            </h2>
            <p className="text-paper-muted text-sm sm:text-base leading-relaxed">
              Latar belakang kejuruan otomotif melatih logika pemecahan masalah yang sistematis hingga level komponen terkecil. Di perkuliahan D4 RPL POLINDRA (IPK 3.80), magang industri di Bandung Techno Park, serta inisiatif mendirikan Pepra Lab, prinsip ini saya terapkan untuk merancang arsitektur database relasional, REST API yang aman, serta antarmuka responsif web dan mobile.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/about"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-ember px-4 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
              >
                Baca profil lengkap
              </Link>
              <Link
                to="/experience"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-paper/[0.08] bg-ink px-4 text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
              >
                Riwayat pengalaman
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl border border-paper/[0.08] bg-ink">
              <div className="text-sm font-medium text-paper">Utama</div>
              <p className="text-xs text-paper-muted mt-1.5 leading-relaxed">
                Laravel, PHP, Flutter, MySQL, PostgreSQL, dan REST API.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-paper/[0.08] bg-ink">
              <div className="text-sm font-medium text-paper">Frontend</div>
              <p className="text-xs text-paper-muted mt-1.5 leading-relaxed">
                HTML, CSS, JS, Bootstrap, Tailwind, AJAX, Vite, TS, React, Next.js, dan Vue.js.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-paper/[0.08] bg-ink">
              <div className="text-sm font-medium text-paper">Mobile &amp; Cloud</div>
              <p className="text-xs text-paper-muted mt-1.5 leading-relaxed">
                Dart, Supabase, Firebase, dan OneSignal.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-paper/[0.08] bg-ink">
              <div className="text-sm font-medium text-paper">Tools &amp; Lainnya</div>
              <p className="text-xs text-paper-muted mt-1.5 leading-relaxed">
                Git, Python, Figma, Wokwi, dan RBAC.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TECH STACK SPECIFICATION ────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeading
            badge="Teknologi"
            title="Alat &amp; bahasa pemrograman"
            description="Teknologi yang digunakan secara langsung dalam pengembangan aplikasi web, mobile, dan basis data produksi."
          />
        </div>

        <div className="rounded-2xl border border-paper/[0.08] bg-ink-soft divide-y divide-paper/[0.08]">
          {TECH_GROUPS.map((row, idx) => (
            <div
              key={row.group}
              className={`reveal reveal-delay-${(idx % 4) + 1} p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8`}
            >
              <div className="font-mono text-xs text-muted-ink sm:w-44 shrink-0">
                {row.group}
              </div>
              <div className="flex flex-wrap gap-2">
                {row.items.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-ink border border-paper/[0.08] text-paper"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES / PACKAGES ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="[&>div]:mb-0">
            <SectionHeading
              badge="Layanan teknis"
              title="Paket pengembangan &amp; solusi"
              description="Pilihan lingkup kerja untuk website kustom, sistem pendukung keputusan, integrasi backend, dan aplikasi mobile."
            />
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-paper-muted hover:text-paper transition-colors duration-150 shrink-0 pb-1"
          >
            <span>Rincian layanan &amp; FAQ</span>
            <ArrowUpRight className="size-4 text-muted-ink" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={`reveal reveal-delay-${(idx % 4) + 1} rounded-2xl border p-6 flex flex-col justify-between transition-colors duration-150 ${
                pkg.popular
                  ? "border-ember/50 bg-ink-soft shadow-[inset_0_1px_0_rgba(245,158,11,0.18)]"
                  : "border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-xs text-muted-ink">
                    {pkg.targetAudience}
                  </span>
                  {pkg.popular && (
                    <span className="font-mono text-[11px] text-ember font-medium">
                      {pkg.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-medium text-lg text-paper mt-1">
                  {pkg.title}
                </h3>
                <p className="text-xs text-paper-muted mt-2 leading-relaxed">
                  {pkg.description}
                </p>

                <div className="mt-5 pt-4 border-t border-paper/[0.08]">
                  <div className="font-mono text-xs text-muted-ink">Mulai dari</div>
                  <div className="font-mono font-medium text-xl text-paper mt-0.5 tabular-nums">
                    {pkg.startingPrice}
                  </div>
                  <div className="font-mono text-xs text-muted-ink mt-1.5 flex items-center gap-1.5 tabular-nums">
                    <Clock className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                    <span>Estimasi {pkg.duration}</span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-xs text-paper-muted">
                  {pkg.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-turf shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3">
                <Link
                  to="/contact"
                  className={`w-full h-10 flex items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition-colors duration-150 ${
                    pkg.popular
                      ? "bg-ember text-ink hover:bg-ember-soft"
                      : "border border-paper/[0.08] bg-ink text-paper hover:bg-ink-raised"
                  }`}
                >
                  <span>Konsultasikan</span>
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal">
          <SectionHeading
            badge="Rekomendasi"
            title="Ulasan dosen &amp; supervisor"
            description="Evaluasi kinerja dan catatan kerja sama dari pembimbing akademik serta mentor magang industri."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, idx) => (
            <figure
              key={t.name}
              className={`reveal reveal-delay-${(idx % 3) + 1} rounded-2xl border border-paper/[0.08] bg-ink-soft p-6 flex flex-col justify-between`}
            >
              <blockquote className="text-sm text-paper/90 leading-relaxed">
                “{t.quote}”
              </blockquote>

              <figcaption className="mt-6 pt-4 border-t border-paper/[0.08]">
                <div className="font-display font-medium text-sm text-paper">{t.name}</div>
                <div className="font-mono text-xs text-ember mt-0.5">{t.role}</div>
                <div className="font-mono text-xs text-muted-ink">{t.company}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── RECENT ARTICLES ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="[&>div]:mb-0">
            <SectionHeading
              badge="Catatan teknis"
              title="Dokumentasi &amp; pembelajaran"
              description="Catatan implementasi algoritma SPK SAW, integrasi payment gateway, dan desain REST API PostgreSQL."
            />
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-paper-muted hover:text-paper transition-colors duration-150 shrink-0 pb-1"
          >
            <span>Semua catatan</span>
            <ArrowUpRight className="size-4 text-muted-ink" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {recentArticles.map((post, idx) => (
            <article
              key={post.slug}
              className={`reveal reveal-delay-${(idx % 2) + 1} rounded-2xl border border-paper/[0.08] bg-ink-soft p-6 hover:border-paper/[0.16] transition-colors duration-150 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-muted-ink mb-3 tabular-nums">
                  <span className="text-ember font-medium">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="font-display font-medium text-lg sm:text-xl text-paper">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: post.slug }}
                    className="hover:text-ember transition-colors duration-150"
                  >
                    {post.title}
                  </Link>
                </h3>

                <p className="text-sm text-paper-muted mt-2 leading-relaxed line-clamp-2">
                  {post.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-paper/[0.08] flex items-center justify-between">
                <span className="font-mono text-xs text-muted-ink tabular-nums">
                  {post.publishedAt}
                </span>
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-paper hover:text-ember transition-colors duration-150"
                >
                  <span>Baca selengkapnya</span>
                  <ArrowUpRight className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── CLOSING CTA ─────────────────────────────────────────────────────── */}
      <section className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-paper/[0.08] bg-ink-soft p-8 sm:p-12 text-center">
          <span className="font-mono text-xs text-ember font-medium mb-2 block">
            Kemitraan &amp; peluang kerja
          </span>
          <h2 className="font-display font-medium text-2xl sm:text-3xl text-paper tracking-tight max-w-2xl mx-auto leading-snug">
            Siap mendiskusikan kebutuhan sistem perangkat lunak Anda
          </h2>
          <p className="mt-3 text-sm sm:text-base text-paper-muted max-w-lg mx-auto leading-relaxed">
            Terbuka untuk posisi full-time software engineer, backend developer, maupun proyek pengembangan aplikasi web dan mobile.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-ember px-5 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              Kirim pesan / konsultasi
            </Link>

            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-paper/[0.08] bg-ink px-5 text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150 tabular-nums"
            >
              <MessageCircle className="size-4 text-turf" strokeWidth={1.5} />
              <span>WhatsApp ({PERSONAL_INFO.phone})</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
