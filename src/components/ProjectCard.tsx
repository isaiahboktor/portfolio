import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Project } from "../data/projects";
import { projectPresentation } from "../data/projectPresentation";
import { ProjectVisual } from "./ProjectVisual";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const presentation = projectPresentation[project.id];
  const metrics = presentation?.metrics.slice(0, featured ? 3 : 2) ?? [];

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`group overflow-hidden rounded-[26px] border border-white/10 bg-[#0d100f] shadow-[0_22px_70px_rgba(0,0,0,.24)] ${
        featured ? "lg:grid lg:grid-cols-[1.18fr_.82fr]" : ""
      }`}
    >
      <Link
        to={`/projects/${project.id}`}
        aria-label={`View ${project.title} case study`}
        className={`block h-full ${featured ? "lg:contents" : ""}`}
      >
        <ProjectVisual
          projectId={project.id}
          compact={!featured}
          className={featured ? "min-h-[330px] lg:min-h-full" : "aspect-[16/10]"}
        />

        <div className={`flex h-full flex-col ${featured ? "p-6 sm:p-8" : "p-5 sm:p-6"}`}>
          <div className="flex items-center justify-between gap-3">
            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
              {project.category}
            </div>
            <div className="font-mono text-[10px] text-zinc-600">{project.year}</div>
          </div>

          <h3 className={`${featured ? "mt-5 text-2xl sm:text-3xl" : "mt-4 text-xl"} font-semibold tracking-[-0.035em] text-white`}>
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

          {metrics.length > 0 ? (
            <div className={`mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 ${featured ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"}`}>
              {metrics.map((metric) => (
                <div key={`${metric.value}-${metric.label}`} className="bg-[#0d100f] p-3.5">
                  <div className="font-mono text-sm font-medium text-zinc-100">{metric.value}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-zinc-600">{metric.label}</div>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, featured ? 4 : 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/8 bg-white/[0.035] px-2.5 py-1 text-[10px] text-zinc-500"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="shrink-0 text-sm text-zinc-500 transition group-hover:translate-x-1 group-hover:text-white">
              View case study →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
