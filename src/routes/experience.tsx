import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Briefcase, GraduationCap, Award, CheckCircle2, ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  EXPERIENCES,
  EDUCATIONS,
  CERTIFICATIONS,
  PERSONAL_INFO,
} from "@/data/portfolio-data";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Pengalaman & Linimasa Proyek | Chandra Apriyanto" },
      {
        name: "description",
        content:
          "Rekam jejak 8 proyek pengembangan aplikasi web dan mobile sejak 2023 serta startup Pepra Lab: Cuplik.com, Buwuh.com, SIMPEG Mobile PERUMDAM, Proyek Akhir SPK SAW POLINDRA, dan Magang Industri Bandung Techno Park.",
      },
      { property: "og:title", content: "Pengalaman & Linimasa Proyek | Chandra Apriyanto" },
      {
        property: "og:description",
        content:
          "Pengalaman nyata Chandra Apriyanto dalam pengembangan Laravel, Flutter, React 19, Supabase, REST API, basis data PostgreSQL/MySQL, dan kepemimpinan startup.",
      },
    ],
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  useReveal();

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16 sm:space-y-20">
      {/* ── HEADER & CV ACTION ──────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-paper/[0.08]">
        <div className="max-w-2xl [&>div]:mb-0">
          <SectionHeading
            as="h1"
            badge="Linimasa pengalaman"
            title="Riwayat proyek, startup &amp; magang industri"
            description="8 proyek pengembangan sistem web dan mobile sejak 2023, mencakup inisiatif startup Pepra Lab, proyek klien media, instansi BUMD, proyek akhir akademik, magang industri di Bandung Techno Park, hingga implementasi sistem untuk instansi dan UKM."
          />
        </div>

        <div className="pb-1 shrink-0">
          <a
            href={PERSONAL_INFO.cvFile}
            download="Chandra-Apriyanto-CV.pdf"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-ember px-4 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
          >
            <Download className="size-4" strokeWidth={1.5} />
            <span>Unduh CV (PDF)</span>
          </a>
        </div>
      </div>

      {/* ── PENGALAMAN PROYEK & KERJA ────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ember font-medium">
          <Briefcase className="size-4 text-muted-ink" strokeWidth={1.5} />
          <span>Linimasa proyek &amp; implementasi</span>
        </div>

        <div className="space-y-8 border-l border-paper/[0.08] ml-2">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company + exp.period} className="reveal relative pl-6 sm:pl-8">
              {/* Hairline-aligned timeline node (8px centered on 1px left border) */}
              <div className="absolute -left-[4.5px] top-6 size-2 rounded-full bg-ember ring-4 ring-ink" />

              <div className="p-6 rounded-2xl border border-paper/[0.08] bg-ink-soft space-y-4 hover:border-paper/[0.16] transition-colors duration-150">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs text-ember font-medium tabular-nums">
                      {exp.period}
                    </span>
                    <h2 className="font-display font-medium text-xl text-paper mt-0.5">
                      {exp.role}
                    </h2>
                    <div className="text-sm text-paper-muted">
                      {exp.company}
                    </div>
                  </div>
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-ink border border-paper/[0.08] text-paper-muted self-start sm:self-auto">
                    {exp.type}
                  </span>
                </div>

                <p className="text-sm text-paper-muted leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Responsibilities & Achievements */}
                <div className="space-y-2 pt-2">
                  <div className="font-mono text-xs font-medium text-paper">
                    Tanggung jawab &amp; implementasi
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-paper-muted">
                    {exp.achievements.map((ach) => (
                      <li key={ach} className="flex items-start gap-2.5">
                        <CheckCircle2 className="size-4 text-turf shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-paper/[0.08] flex flex-wrap gap-1.5">
                  {exp.stack.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-2 py-0.5 rounded-md bg-ink text-paper-muted border border-paper/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PENDIDIKAN & SERTIFIKASI ────────────────────────────────────────── */}
      <section className="reveal border-t border-paper/[0.08] pt-12 grid md:grid-cols-2 gap-8">
        {/* Pendidikan */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-ember font-medium">
            <GraduationCap className="size-4 text-muted-ink" strokeWidth={1.5} />
            <span>Pendidikan formal</span>
          </div>

          <div className="space-y-4">
            {EDUCATIONS.map((edu) => (
              <div key={edu.institution} className="p-6 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2">
                <span className="font-mono text-xs text-muted-ink tabular-nums">{edu.period}</span>
                <h3 className="font-display font-medium text-lg text-paper">{edu.degree}</h3>
                <div className="font-mono text-xs text-ember font-medium">{edu.institution}</div>
                <p className="text-xs sm:text-sm text-paper-muted leading-relaxed pt-1">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sertifikasi */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs text-ember font-medium">
            <Award className="size-4 text-muted-ink" strokeWidth={1.5} />
            <span>Sertifikasi &amp; pelatihan</span>
          </div>

          <div className="space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display font-medium text-sm text-paper">{cert.name}</h3>
                  <div className="font-mono text-xs text-muted-ink mt-0.5 tabular-nums">
                    {cert.issuer} ({cert.year})
                  </div>
                </div>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md bg-ink border border-paper/[0.08] text-paper-muted shrink-0">
                  Resmi
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────────── */}
      <section className="reveal border-t border-paper/[0.08] pt-12 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2 className="font-display font-medium text-2xl text-paper">
            Tertarik mengajak bergabung ke tim Anda
          </h2>
          <p className="text-sm text-paper-muted">
            Saya terbuka untuk posisi Fullstack Developer, Mobile Developer (Flutter), Backend Engineer (Laravel), maupun Frontend Developer (React).
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-ember px-5 text-sm font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              <span>Hubungi Chandra Apriyanto</span>
              <ArrowUpRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
