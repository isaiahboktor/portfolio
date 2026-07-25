import { Link, useParams } from "react-router-dom";
import ImageGallery from "../components/ImageGallery";
import { InteractiveShowcase } from "../components/InteractiveShowcase";
import PdfEmbed from "../components/PdfEmbed";
import { ProjectVisual } from "../components/ProjectVisual";
import { WaferEngineeringDashboard } from "../components/WaferEngineeringDashboard";
import { projectPresentation } from "../data/projectPresentation";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { id } = useParams();
  const projectIndex = projects.findIndex((project) => project.id === id);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <div className="page-shell py-20">
        <div className="eyebrow">404 / Project not found</div>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white">That case study is not here.</h1>
        <Link to="/projects" className="button-secondary mt-8">
          ← Back to projects
        </Link>
      </div>
    );
  }

  const presentation = projectPresentation[project.id];
  const hasImages = Boolean(project.images?.length);
  const hasVideo = Boolean(project.video);
  const hasInteractive = Boolean(project.modelGlb || project.quantum);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <div className="pb-20 sm:pb-28">
      <header className="page-shell pb-10 pt-10 sm:pb-14 sm:pt-14">
        <div className="mb-9 flex items-center justify-between gap-4">
          <Link to="/projects" className="text-sm text-zinc-500 transition hover:text-white">
            ← All projects
          </Link>
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-700">
            Case study {String(projectIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </div>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,.6fr)] lg:gap-14">
          <div>
            <div className="eyebrow">
              {project.year} • {project.category}
            </div>
            <h1 className="mt-5 max-w-5xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">{project.tagline}</p>
          </div>

          <div className="lg:pb-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-600">Technical domains</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-zinc-400">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {project.disclosure ? (
          <div className="mt-8 flex max-w-4xl gap-3 rounded-2xl border border-amber-200/15 bg-amber-200/[0.045] px-4 py-3.5 text-sm leading-6 text-amber-50/70">
            <span aria-hidden="true" className="mt-0.5 text-amber-200/60">◇</span>
            <span>{project.disclosure}</span>
          </div>
        ) : null}
      </header>

      <main className="page-shell space-y-6">
        <ProjectVisual projectId={project.id} className="min-h-[340px] rounded-[30px] border border-white/10 sm:min-h-[500px]" />

        {presentation ? (
          <section className="grid gap-px overflow-hidden rounded-[28px] border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
            {presentation.metrics.map((metric) => (
              <div key={`${metric.value}-${metric.label}`} className="bg-[#0b0d0c] p-5 sm:p-6">
                <div className="font-mono text-xl tracking-[-0.04em] text-white">{metric.value}</div>
                <div className="mt-2 text-xs font-medium text-zinc-300">{metric.label}</div>
                {metric.detail ? <div className="mt-2 text-[11px] leading-5 text-zinc-600">{metric.detail}</div> : null}
              </div>
            ))}
          </section>
        ) : null}

        {project.id === "tsmc-wafer-thermal" ? <WaferEngineeringDashboard /> : null}

        {presentation ? (
          <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d]">
            <div className="grid lg:grid-cols-[.72fr_1.28fr]">
              <div className="border-b border-white/8 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <div className="eyebrow">My ownership</div>
                <p className="mt-4 text-base leading-8 text-zinc-300">{presentation.role}</p>
                <div className="mt-7 border-t border-white/8 pt-5">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">Evidence available</div>
                  <p className="mt-2 text-xs leading-5 text-zinc-500">{presentation.evidenceLabel}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="eyebrow">Engineering process</div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {presentation.phases.map((phase, index) => (
                    <div key={phase.label} className="rounded-2xl border border-white/8 bg-white/[0.025] p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm font-medium text-white">{phase.label}</div>
                        <div className="font-mono text-[9px] text-zinc-700">0{index + 1}</div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-zinc-500">{phase.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="rounded-[28px] border border-white/10 bg-[#0b0e0d] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[.38fr_.62fr]">
            <div>
              <div className="eyebrow">Engineering evidence</div>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
                What the work demonstrates.
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-500">
                The original verified project highlights are preserved here in full.
              </p>
            </div>
            <ol className="divide-y divide-white/8 border-y border-white/8">
              {project.highlights.map((highlight, index) => (
                <li key={highlight} className="grid grid-cols-[34px_1fr] gap-4 py-5">
                  <div className="pt-1 font-mono text-[10px] text-zinc-700">{String(index + 1).padStart(2, "0")}</div>
                  <p className="text-sm leading-7 text-zinc-300">{highlight}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {hasInteractive ? <InteractiveShowcase project={project} /> : null}

        {hasImages || hasVideo ? (
          <section className={`grid gap-6 ${hasImages && hasVideo ? "lg:grid-cols-2" : ""}`}>
            {hasImages ? <ImageGallery images={project.images!} /> : null}
            {hasVideo ? (
              <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d]">
                <div className="border-b border-white/8 px-5 py-5 sm:px-7">
                  <div className="eyebrow">Project video</div>
                  <div className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">Build, test, and result</div>
                </div>
                <div className="bg-black/40">
                  {project.video!.type === "file" ? (
                    <video controls preload="metadata" className="aspect-video w-full bg-black">
                      <source src={project.video!.src} />
                    </video>
                  ) : (
                    <iframe
                      className="aspect-video w-full"
                      src={project.video!.src}
                      title={`${project.title} video`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {project.pdf ? (
          <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d]">
            <div className="flex flex-col gap-4 border-b border-white/8 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <div className="eyebrow">Complete documentation</div>
                <div className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">Project PDF</div>
              </div>
              <a href={project.pdf} target="_blank" rel="noreferrer" className="button-secondary self-start">
                Open PDF
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="p-3 sm:p-4">
              <PdfEmbed src={project.pdf} title={`${project.title} PDF`} />
            </div>
          </section>
        ) : null}
      </main>

      <footer className="page-shell mt-16 sm:mt-20">
        <Link
          to={`/projects/${nextProject.id}`}
          className="group block overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] p-6 transition hover:border-white/20 hover:bg-white/[0.04] sm:p-8"
        >
          <div className="eyebrow">Next case study</div>
          <div className="mt-4 flex items-end justify-between gap-5">
            <div>
              <div className="text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">{nextProject.title}</div>
              <div className="mt-2 text-sm text-zinc-500">{nextProject.category}</div>
            </div>
            <div className="text-2xl text-zinc-600 transition group-hover:translate-x-1 group-hover:text-white">→</div>
          </div>
        </Link>
      </footer>
    </div>
  );
}
