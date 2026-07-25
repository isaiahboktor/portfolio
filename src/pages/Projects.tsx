import { useMemo, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const values = new Set(projects.map((project) => project.category));
    return ["All", ...Array.from(values).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const searchText = `${project.title} ${project.tagline} ${project.tags.join(" ")}`.toLowerCase();
      const matchesQuery = normalizedQuery.length === 0 || searchText.includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <div className="pb-20 sm:pb-28">
      <section className="page-shell pb-12 pt-14 sm:pb-16 sm:pt-20">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="eyebrow">Project index / 2023–2026</div>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
              Engineering work, shown end to end.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
              Nine case studies across semiconductor equipment, thermal analysis, CAD, robotics, experimental fluids,
              product design, computational physics, and biomaterials.
            </p>
          </div>
          <div className="rounded-2xl border border-white/8 bg-white/[0.025] px-5 py-4">
            <div className="font-mono text-3xl tracking-[-0.05em] text-white">{projects.length}</div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-600">Complete case studies</div>
          </div>
        </div>
      </section>

      <section className="sticky top-[72px] z-30 border-y border-white/8 bg-[#070908]/90 backdrop-blur-xl">
        <div className="page-shell flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block lg:w-[340px]">
            <span className="sr-only">Search projects</span>
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600">⌕</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search MATLAB, DFM, pneumatics..."
              className="w-full rounded-xl border border-white/8 bg-white/[0.035] py-3 pl-10 pr-4 text-sm text-zinc-200 outline-none transition placeholder:text-zinc-700 focus:border-cyan-200/25 focus:bg-white/[0.05]"
            />
          </label>

          <div className="flex gap-2 overflow-x-auto pb-1 lg:max-w-[740px]">
            {categories.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setCategory(value)}
                className={`shrink-0 rounded-full border px-3 py-2 text-xs transition ${
                  category === value
                    ? "border-white bg-white text-black"
                    : "border-white/8 bg-white/[0.025] text-zinc-500 hover:border-white/15 hover:text-zinc-200"
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell pt-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
            {filteredProjects.length} {filteredProjects.length === 1 ? "result" : "results"}
          </div>
          {query || category !== "All" ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="text-xs text-zinc-500 transition hover:text-white"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-[26px] border border-dashed border-white/10 px-6 py-20 text-center">
            <div className="text-lg font-medium text-zinc-300">No projects match those filters.</div>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
              className="mt-3 text-sm text-cyan-200"
            >
              Show all projects →
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
