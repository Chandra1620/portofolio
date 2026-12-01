import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  featuredLayout?: boolean;
}

export function ProjectCard({ project, featuredLayout = false }: ProjectCardProps) {
  return (
    <article
      className={`rounded-2xl border border-paper/[0.08] bg-ink-soft transition-colors duration-150 hover:border-paper/[0.16] flex flex-col justify-between ${
        featuredLayout ? "lg:grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8" : "p-6"
      }`}
    >
      {/* Thumbnail Container — Clean unobstructed screenshot */}
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        className={`block overflow-hidden rounded-xl border border-paper/[0.08] bg-ink aspect-[16/10] ${
          featuredLayout ? "lg:col-span-7" : "w-full mb-5"
        }`}
      >
        <img
          src={project.thumbnail}
          alt={`Pratinjau antarmuka ${project.title}`}
          loading="lazy"
          decoding="async"
          width={1024}
          height={768}
          className="size-full object-cover transition-opacity duration-150 hover:opacity-90"
        />
      </Link>

      {/* Info & Content */}
      <div className={`flex flex-col justify-between ${featuredLayout ? "lg:col-span-5" : "flex-1"}`}>
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-xs text-muted-ink mb-2 tabular-nums">
            <span>{project.category} · {project.client}</span>
            <span>{project.year}</span>
          </div>

          <h3 className="font-display font-medium text-xl text-paper leading-snug">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="hover:text-ember transition-colors duration-150"
            >
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-paper-muted mt-2 leading-relaxed line-clamp-3">
            {project.summary}
          </p>

          {project.metrics[0] && (
            <div className="mt-4 pl-3 border-l-2 border-turf text-xs font-mono text-paper/90">
              {project.metrics[0]}
            </div>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.stack.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2 py-0.5 rounded-md bg-ink-raised text-paper-muted border border-paper/[0.06]"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 5 && (
              <span className="font-mono text-xs px-2 py-0.5 text-muted-ink tabular-nums">
                +{project.stack.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-5 mt-5 border-t border-paper/[0.08] flex items-center justify-between gap-4">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="inline-flex items-center gap-1 text-xs font-medium text-paper hover:text-ember transition-colors duration-150"
          >
            <span>Pelajari studi kasus</span>
            <ArrowUpRight className="size-3.5 text-muted-ink" strokeWidth={1.5} />
          </Link>

          <div className="flex items-center gap-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-muted-ink hover:text-paper transition-colors duration-150"
              >
                Repositori
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-ember hover:underline"
              >
                Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
