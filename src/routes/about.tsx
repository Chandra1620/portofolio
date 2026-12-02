import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, MapPin, ArrowUpRight, Rocket, Layers, Wrench, Smartphone } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GraduationShowcase } from "@/components/editorial/GraduationShowcase";
import {
  PERSONAL_INFO,
  WORK_PRINCIPLES,
  SKILL_CATEGORIES,
  FUN_FACTS,
  EDUCATIONS,
} from "@/data/portfolio-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Tentang Chandra Apriyanto | Profil & Keahlian Fullstack" },
      {
        name: "description",
        content:
          "Profil lengkap Chandra Apriyanto — Lulusan D4 Rekayasa Perangkat Lunak POLINDRA (IPK 3.80) & Founder Pepra Lab. Pengalaman 8 proyek web dan mobile dengan fokus Laravel, Flutter, React, Supabase, dan PostgreSQL.",
      },
      { property: "og:title", content: "Tentang Chandra Apriyanto | Profil & Keahlian" },
      {
        property: "og:description",
        content:
          "Kenali latar belakang pendidikan D4 RPL POLINDRA (IPK 3.80), peran Founder di Pepra Lab, dan penguasaan teknologi Chandra Apriyanto.",
      },
    ],
  }),
  component: AboutPage,
});

function FactIcon({ name }: { name: string }) {
  switch (name) {
    case "rocket":
      return <Rocket className="size-4 text-muted-ink" strokeWidth={1.5} />;
    case "layers":
      return <Layers className="size-4 text-muted-ink" strokeWidth={1.5} />;
    case "wrench":
      return <Wrench className="size-4 text-muted-ink" strokeWidth={1.5} />;
    default:
      return <Smartphone className="size-4 text-muted-ink" strokeWidth={1.5} />;
  }
}

function AboutPage() {
  useReveal();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* ── PROFIL UTAMA ────────────────────────────────────────────────────── */}
      <section className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-paper/[0.08] bg-ink-soft p-3">
            <div className="rounded-xl overflow-hidden border border-paper/[0.08] bg-ink">
              <img
                src={PERSONAL_INFO.portraitImage}
                alt="Foto Chandra Apriyanto"
                width={1200}
                height={1600}
                fetchPriority="high"
                decoding="async"
                className="w-full aspect-[4/5] object-cover object-top"
              />
            </div>
            <div className="pt-3 px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-medium text-base text-paper">
                  Chandra Apriyanto
                </span>
                <span className="font-mono text-xs text-muted-ink tabular-nums">
                  IPK 3.80
                </span>
              </div>
              <div className="font-mono text-xs text-muted-ink mt-1 flex items-center gap-1.5">
                <MapPin className="size-3.5 text-muted-ink" strokeWidth={1.5} />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href={PERSONAL_INFO.cvFile}
              download="Chandra-Apriyanto-CV.pdf"
              className="w-full h-10 flex items-center justify-center gap-2 rounded-lg bg-ember text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              <Download className="size-4" strokeWidth={1.5} />
              <span>Unduh dokumen CV (PDF)</span>
            </a>
            <Link
              to="/contact"
              className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-paper/[0.08] bg-ink-soft text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
            >
              <span>Hubungi langsung</span>
              <ArrowUpRight className="size-4 text-muted-ink" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="font-mono text-xs text-ember font-medium block">
              Profil lengkap · D4 RPL POLINDRA (IPK 3.80) · Founder Pepra Lab
            </span>
            <h1 className="font-display font-medium text-3xl sm:text-5xl text-paper tracking-tight leading-[1.12]">
              Rekayasa perangkat lunak berbasis logika terstruktur dan kebutuhan nyata
            </h1>
          </div>

          <div className="space-y-4 text-sm sm:text-base text-paper-muted leading-relaxed">
            <p className="text-paper p-5 rounded-xl bg-ink-soft border border-paper/[0.08] leading-relaxed">
              “{PERSONAL_INFO.summary}”
            </p>

            <p>
              Bagi saya, software engineering adalah seni menyatukan presisi logika dengan kepraktisan dunia nyata. Mengawali pendidikan di bidang teknik kejuruan (SMK Malaka Jakarta - TKR), saya terbiasa memahami cara kerja sistem mekanis dari setiap komponen terkecilnya. Pola pikir sistematis tersebut kemudian saya kembangkan saat menempuh studi D4 Rekayasa Perangkat Lunak di Politeknik Negeri Indramayu (POLINDRA) hingga lulus dengan predikat sangat memuaskan (IPK 3.80).
            </p>

            <p>
              Sejak 2023, saya telah menyelesaikan 8 proyek aplikasi web dan mobile. Sebagai salah satu Founder di Pepra Lab, saya memimpin pengembangan produk digital SaaS pendidikan dan menangani klien seperti modernisasi portal berita Cuplik.com ke Laravel 13, PostgreSQL, dan Tailwind CSS 4 berarsitektur MVC. Saya juga mengembangkan aplikasi undangan digital Buwuh.com berbasis React 19, TypeScript, dan TanStack Query, serta aplikasi kepegawaian SIMPEG Mobile PERUMDAM Tirta Darma Ayu untuk 7 peran pengguna menggunakan Flutter dan Supabase.
            </p>

            <p>
              Fokus utama saya berada pada arsitektur backend Laravel, perancangan basis data PostgreSQL/MySQL, implementasi REST API yang aman (RBAC &amp; sanitasi input anti-XSS), integrasi notifikasi multi-kanal (OneSignal &amp; FCM), serta algoritma pengambilan keputusan SPK metode Simple Additive Weighting (SAW). Saya selalu mengedepankan pengujian end-to-end, struktur kode bersih, dan komunikasi yang terbuka saat berkolaborasi dalam tim.
            </p>
          </div>
        </div>
      </section>

      {/* ── SKILLS CATEGORIES ───────────────────────────────────────────────── */}
      <section className="border-t border-paper/[0.08] pt-12">
        <div className="reveal">
          <SectionHeading
            badge="Keahlian teknis"
            title="Kompetensi &amp; penguasaan alat"
            description="Daftar keahlian backend, basis data, antarmuka web, aplikasi mobile, dan penguasaan tooling yang digunakan pada proyek nyata."
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.category}
              className={`reveal reveal-delay-${(idx % 4) + 1} rounded-xl border border-paper/[0.08] bg-ink-soft p-5 flex flex-col justify-between`}
            >
              <div>
                <h3 className="font-display font-medium text-base text-paper pb-3 border-b border-paper/[0.08] mb-3">
                  {cat.category}
                </h3>
                <div className="space-y-2">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between gap-2 p-2 rounded-lg bg-ink border border-paper/[0.06]"
                    >
                      <span className="text-xs text-paper">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-ink-raised text-muted-ink shrink-0">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PENDIDIKAN ──────────────────────────────────────────────────────── */}
      <section className="border-t border-paper/[0.08] pt-12">
        <div className="reveal">
          <SectionHeading
            badge="Pendidikan formal"
            title="Riwayat pendidikan &amp; kualifikasi"
            description="Latar belakang akademik yang membentuk dasar pemikiran rekayasa perangkat lunak dan analisis sistem."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATIONS.map((edu, idx) => (
            <div
              key={edu.institution}
              className={`reveal reveal-delay-${(idx % 2) + 1} p-6 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2.5`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-ember font-medium tabular-nums">
                  {edu.period}
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-ink border border-paper/[0.08] text-paper tabular-nums">
                  {edu.gpa}
                </span>
              </div>
              <h3 className="font-display font-medium text-xl text-paper">{edu.degree}</h3>
              <div className="text-sm text-paper-muted">{edu.institution}</div>
              <p className="text-xs sm:text-sm text-paper-muted leading-relaxed pt-1">
                {edu.details}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-8">
          <GraduationShowcase />
        </div>
      </section>

      {/* ── PRINSIP KERJA ───────────────────────────────────────────────────── */}
      <section className="border-t border-paper/[0.08] pt-12">
        <div className="reveal">
          <SectionHeading
            badge="Prinsip profesional"
            title="Standar &amp; etika kerja"
            description="Nilai-nilai yang dipegang saat mengembangkan sistem mandiri maupun berkolaborasi dalam tim teknis."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {WORK_PRINCIPLES.map((principle, idx) => (
            <div
              key={principle.title}
              className={`reveal reveal-delay-${(idx % 4) + 1} p-6 rounded-xl border border-paper/[0.08] bg-ink-soft`}
            >
              <div className="font-mono text-xs text-ember mb-2 tabular-nums">
                {principle.number}
              </div>
              <h3 className="font-display font-medium text-lg text-paper">
                {principle.title}
              </h3>
              <p className="text-paper-muted text-xs sm:text-sm leading-relaxed mt-2">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MINAT & AKTIVITAS PERSONAL ──────────────────────────────────────── */}
      <section className="border-t border-paper/[0.08] pt-12">
        <div className="reveal">
          <SectionHeading
            badge="Aktivitas"
            title="Minat &amp; eksplorasi di luar kode"
            description="Aktivitas yang melengkapi perspektif dalam memecahkan masalah sistematis."
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FUN_FACTS.map((fact, idx) => (
            <div
              key={fact.fact}
              className={`reveal reveal-delay-${(idx % 4) + 1} p-5 rounded-xl border border-paper/[0.08] bg-ink-soft flex flex-col gap-3`}
            >
              <div className="size-8 rounded-lg bg-ink border border-paper/[0.08] grid place-items-center">
                <FactIcon name={fact.icon} />
              </div>
              <p className="text-xs sm:text-sm text-paper-muted leading-relaxed">{fact.fact}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────────────────── */}
      <section className="reveal border-t border-paper/[0.08] pt-12 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2 className="font-display font-medium text-2xl sm:text-3xl text-paper">
            Tertarik merekrut atau berdiskusi proyek
          </h2>
          <p className="text-paper-muted text-sm sm:text-base">
            Siap berkontribusi pada tim software engineering Anda atau mendiskusikan kebutuhan sistem aplikasi Anda.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/contact"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-ember px-5 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              Hubungi sekarang
            </Link>
            <Link
              to="/projects"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-paper/[0.08] bg-ink-soft px-5 text-sm font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
            >
              Lihat 8 proyek
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
