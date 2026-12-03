import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Layers,
  Calendar,
  User,
  Users,
  Briefcase,
} from "lucide-react";

import { useReveal } from "@/hooks/use-reveal";
import { PROJECTS } from "@/data/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) {
      throw notFound();
    }
    const currentIndex = PROJECTS.findIndex((p) => p.slug === params.slug);
    const prevProject =
      currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
    const nextProject =
      currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

    return { project, prevProject, nextProject };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.project) {
      return { meta: [{ title: "Proyek Tidak Ditemukan" }] };
    }
    return {
      meta: [
        { title: `${loaderData.project.title} | Studi Kasus Chandra Apriyanto` },
        { name: "description", content: loaderData.project.summary },
        { property: "og:title", content: `${loaderData.project.title} | Studi Kasus` },
        { property: "og:description", content: loaderData.project.summary },
      ],
    };
  },
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  useReveal();
  const { project, prevProject, nextProject } = Route.useLoaderData();
  const caseStudy = project.caseStudy;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 sm:space-y-16">
      {/* ── BACK BUTTON ────────────────────────────────────────────────────── */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-paper-muted hover:text-paper transition-colors duration-150"
        >
          <ArrowLeft className="size-4 text-muted-ink" strokeWidth={1.5} />
          <span>Kembali ke daftar proyek</span>
        </Link>
      </div>

      {/* ── HERO PROYEK ────────────────────────────────────────────────────── */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
          <span className="px-2.5 py-0.5 rounded-md bg-ink-soft text-paper border border-paper/[0.08]">
            {project.category}
          </span>
          <span className="text-muted-ink">Tahun {project.year}</span>
        </div>

        <h1 className="font-display font-medium text-3xl sm:text-5xl text-paper tracking-tight leading-[1.12]">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-paper-muted">
          {project.tagline}
        </p>

        {/* Large Cover Image */}
        <div className="overflow-hidden rounded-2xl border border-paper/[0.08] bg-ink-soft aspect-[16/10] mt-6">
          <img
            src={project.thumbnail}
            alt={`Tangkapan layar proyek ${project.title}`}
            fetchPriority="high"
            decoding="async"
            width={1024}
            height={768}
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* ── METADATA TABLE & ACTIONS ────────────────────────────────────────── */}
      <div className="reveal grid md:grid-cols-12 gap-6 p-6 rounded-2xl border border-paper/[0.08] bg-ink-soft">
        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-5 font-mono text-xs">
          <div>
            <div className="text-muted-ink flex items-center gap-1.5 mb-1">
              <User className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Peran
            </div>
            <div className="text-paper font-sans font-medium text-sm">{project.role}</div>
          </div>
          <div>
            <div className="text-muted-ink flex items-center gap-1.5 mb-1">
              <Briefcase className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Institusi / klien
            </div>
            <div className="text-paper font-sans font-medium text-sm">{project.client}</div>
          </div>
          <div>
            <div className="text-muted-ink flex items-center gap-1.5 mb-1">
              <Calendar className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Durasi
            </div>
            <div className="text-paper font-sans font-medium text-sm tabular-nums">{project.duration}</div>
          </div>
          <div>
            <div className="text-muted-ink flex items-center gap-1.5 mb-1">
              <Users className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Tim
            </div>
            <div className="text-paper font-sans font-medium text-sm">{project.team}</div>
          </div>
          <div className="col-span-2">
            <div className="text-muted-ink flex items-center gap-1.5 mb-1">
              <Layers className="size-3.5 text-muted-ink" strokeWidth={1.5} /> Tech stack
            </div>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md bg-ink border border-paper/[0.08] text-xs text-paper-muted"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="md:col-span-4 flex flex-col justify-center gap-2.5 border-t md:border-t-0 md:border-l border-paper/[0.08] pt-4 md:pt-0 md:pl-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-ember text-xs font-medium text-ink hover:bg-ember-soft transition-colors duration-150"
            >
              <span>Buka demo aktif</span>
              <ExternalLink className="size-3.5" strokeWidth={1.5} />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg border border-paper/[0.08] bg-ink text-xs font-medium text-paper hover:bg-ink-raised transition-colors duration-150"
            >
              <Github className="size-3.5 text-muted-ink" strokeWidth={1.5} />
              <span>Lihat repositori GitHub</span>
            </a>
          )}
        </div>
      </div>

      {/* ── CASE STUDY CONTENT ──────────────────────────────────────────────── */}
      {caseStudy ? (
        <div className="space-y-12 text-paper">
          {/* Latar Belakang & Masalah */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Latar belakang &amp; tantangan operasional
            </h2>
            <p className="text-sm sm:text-base text-paper-muted leading-relaxed">
              {caseStudy.overview}
            </p>

            <div className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-1.5">
              <div className="font-mono text-xs text-ember font-medium flex items-center gap-2">
                <AlertTriangle className="size-4 text-ember" strokeWidth={1.5} />
                <span>Masalah awal klien</span>
              </div>
              <p className="text-paper-muted text-xs sm:text-sm leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>
          </section>

          {/* Sasaran Terukur */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Sasaran sistem
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {caseStudy.objectives.map((obj) => (
                <div
                  key={obj}
                  className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft flex items-start gap-2.5"
                >
                  <CheckCircle2 className="size-4 text-turf shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-xs sm:text-sm text-paper/90">{obj}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Proses Pengerjaan */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Tahapan eksekusi &amp; pengembangan
            </h2>
            <div className="space-y-3">
              {caseStudy.process.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-1.5"
                >
                  <div className="font-mono text-xs text-ember font-medium tabular-nums">
                    Tahap {step.step} · {step.title}
                  </div>
                  <p className="text-paper-muted text-xs sm:text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Keputusan Teknis */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper flex items-center gap-2">
              <Cpu className="size-5 text-muted-ink" strokeWidth={1.5} />
              <span>Keputusan arsitektur &amp; basis data</span>
            </h2>
            <div className="space-y-3">
              {caseStudy.technicalDecisions.map((tech) => (
                <div
                  key={tech.decision}
                  className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2"
                >
                  <div className="font-display font-medium text-base text-paper">{tech.decision}</div>
                  <div className="text-xs sm:text-sm text-paper-muted">
                    <span className="text-paper font-medium">Alasan:</span> {tech.reason}
                  </div>
                  <div className="text-xs font-mono text-muted-ink pt-2 border-t border-paper/[0.08]">
                    Alternatif yang dipertimbangkan: {tech.alternative}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Fitur Utama */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Fitur kunci yang diimplementasikan
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {caseStudy.keyFeatures.map((f) => (
                <div key={f.title} className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft">
                  <h3 className="font-display font-medium text-sm sm:text-base text-paper">{f.title}</h3>
                  <p className="text-xs text-paper-muted mt-1.5 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Tantangan & Solusi */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Kendala teknis &amp; penyelesaian
            </h2>
            <div className="space-y-3">
              {caseStudy.challenges.map((c) => (
                <div key={c.issue} className="p-5 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-1.5">
                  <div className="text-xs sm:text-sm font-medium text-paper flex items-center gap-2">
                    <AlertTriangle className="size-4 text-ember shrink-0" strokeWidth={1.5} />
                    <span>Tantangan: {c.issue}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-paper-muted pl-6">
                    <span className="text-turf font-medium">Solusi:</span> {c.solution}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hasil & Metrik Nyata */}
          <section className="reveal space-y-4">
            <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
              Hasil &amp; metrik terukur
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {caseStudy.results.map((res) => (
                <div key={res.metric} className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft">
                  <div className="font-mono font-medium text-lg text-paper tabular-nums">
                    {res.metric}
                  </div>
                  <p className="text-xs text-paper-muted mt-1 leading-relaxed">{res.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pelajaran yang Dipetik */}
          <section className="reveal p-6 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-2">
            <div className="font-mono text-xs text-ember font-medium flex items-center gap-2">
              <Lightbulb className="size-4 text-muted-ink" strokeWidth={1.5} />
              <span>Refleksi &amp; pelajaran teknis</span>
            </div>
            <p className="text-xs sm:text-sm text-paper/90 leading-relaxed">
              “{caseStudy.lessonsLearned}”
            </p>
          </section>

          {/* Galeri Screenshot */}
          {caseStudy.gallery && caseStudy.gallery.length > 0 && (
            <section className="reveal space-y-4">
              <h2 className="font-display font-medium text-xl sm:text-2xl text-paper">
                Dokumentasi antarmuka sistem
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {caseStudy.gallery.map((item) => (
                  <div key={item.title} className="rounded-xl overflow-hidden border border-paper/[0.08] bg-ink-soft">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      width={1024}
                      height={768}
                      className="w-full aspect-[16/10] object-cover"
                    />
                    <div className="p-4 border-t border-paper/[0.08]">
                      <div className="font-display font-medium text-sm text-paper">{item.title}</div>
                      <div className="font-mono text-xs text-muted-ink mt-0.5">{item.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="p-6 rounded-xl border border-paper/[0.08] bg-ink-soft space-y-3">
          <h2 className="font-display font-medium text-xl text-paper">Ringkasan proyek</h2>
          <p className="text-sm text-paper-muted leading-relaxed">{project.summary}</p>
        </div>
      )}

      {/* ── PREV / NEXT PROJECT NAVIGATION ───────────────────────────────────── */}
      <div className="reveal pt-10 border-t border-paper/[0.08] grid sm:grid-cols-2 gap-4">
        {prevProject && (
          <Link
            to="/projects/$slug"
            params={{ slug: prevProject.slug }}
            className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16] transition-colors duration-150 flex items-center gap-3 text-left group"
          >
            <ArrowLeft className="size-4 text-muted-ink group-hover:text-paper transition-colors duration-150 shrink-0" strokeWidth={1.5} />
            <div>
              <div className="font-mono text-xs text-muted-ink">Proyek sebelumnya</div>
              <div className="font-display font-medium text-sm sm:text-base text-paper group-hover:text-ember transition-colors duration-150">
                {prevProject.title}
              </div>
            </div>
          </Link>
        )}

        {nextProject && (
          <Link
            to="/projects/$slug"
            params={{ slug: nextProject.slug }}
            className="p-4 rounded-xl border border-paper/[0.08] bg-ink-soft hover:border-paper/[0.16] transition-colors duration-150 flex items-center justify-between text-right group sm:col-start-2"
          >
            <div className="w-full">
              <div className="font-mono text-xs text-muted-ink">Proyek berikutnya</div>
              <div className="font-display font-medium text-sm sm:text-base text-paper group-hover:text-ember transition-colors duration-150">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="size-4 text-muted-ink group-hover:text-paper transition-colors duration-150 shrink-0 ml-3" strokeWidth={1.5} />
          </Link>
        )}
      </div>
    </div>
  );
}
