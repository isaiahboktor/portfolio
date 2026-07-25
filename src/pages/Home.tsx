import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import CursorGlow from "../components/CursorGlow";
import ProjectCard from "../components/ProjectCard";
import ScrollProgress from "../components/ScrollProgress";
import { projects } from "../data/projects";
import { experience, leadershipMetrics } from "../data/projectPresentation";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.07 * index, duration: 0.65, ease: [0.22, 1, 0.36, 1] }
  })
};

const capabilities = [
  { label: "Numerics + simulation", tools: "MATLAB • Python • WebGL" },
  { label: "CAD + DFM", tools: "SolidWorks • SLS" },
  { label: "Robotics + mechanisms", tools: "Integration • Iteration" },
  { label: "Experimental design", tools: "Parameter sweeps" },
  { label: "Research synthesis", tools: "CNT/Graphene" }
];

const snapshot = [
  {
    value: "9",
    label: "Engineering case studies",
    detail: "Across simulation, CAD/DFM, robotics, experiments, manufacturing, and research"
  },
  {
    value: "17",
    label: "Production tools analyzed",
    detail: "Geometry, thermal behavior, measurements, and reliability evidence integrated"
  },
  {
    value: "3",
    label: "Interactive formats",
    detail: "Web demos, 3D model viewers, and embedded media"
  },
  {
    value: "2",
    label: "Physical prototypes built",
    detail: "Designed, fabricated, and tested with documented failure modes"
  }
];

const featuredIds = ["tsmc-wafer-thermal", "heat-transfer-2d", "me2110", "nanomed-capsule"];
const featuredProjects = featuredIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is (typeof projects)[number] => Boolean(project));

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      <ScrollProgress />
      <CursorGlow />

      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1050px] overflow-hidden">
        <div className="absolute left-[8%] top-[-18%] h-[580px] w-[580px] rounded-full bg-cyan-300/[0.08] blur-[120px]" />
        <div className="absolute right-[-8%] top-[5%] h-[700px] w-[700px] rounded-full bg-amber-300/[0.055] blur-[140px]" />
        <div className="absolute inset-0 opacity-40 engineering-grid" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#070908]/70 to-[#070908]" />
      </div>

      <section className="page-shell pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,.9fr)] lg:gap-16">
          <motion.div initial="hidden" animate="visible" className="relative z-10">
            <motion.div
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.8)]" />
              Mechanical Engineering • Heat Transfer • CAD • Robotics • Research
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              className="mt-7 max-w-[900px] text-[clamp(2.9rem,5.2vw,5.2rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-white"
            >
              Building engineering systems that look{" "}
              <span className="text-zinc-400">beautiful</span> and{" "}
              <span className="text-gradient">work under constraints</span>.
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg"
            >
              I start with first principles and end with something you can touch—an interactive demo,
              a build-ready model, a robot that runs, or a paper that holds up—measured and clearly defended.
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="button-primary">
                View Projects
                <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/resume" className="button-secondary">
                Resume
              </Link>
              <a href="#featured" className="button-quiet">
                Explore Highlights ↓
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-16 -z-10 rounded-full bg-cyan-300/[0.06] blur-3xl" />
            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0d100f]/95 shadow-[0_32px_100px_rgba(0,0,0,.46)]">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Engineering profile / 2026
                </div>
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-zinc-700" />
                  <span className="h-2 w-2 rounded-full bg-cyan-300" />
                </div>
              </div>

              <div className="relative min-h-[360px] overflow-hidden bg-[#07100f] engineering-grid">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_64%_42%,rgba(34,211,238,.18),transparent_38%)]" />
                <div className="absolute right-[-12%] top-[5%] h-[88%] w-[88%] rounded-full border border-cyan-100/15 wafer-field opacity-75 shadow-[0_0_80px_rgba(34,211,238,.16)]">
                  <div className="absolute inset-[12%] rounded-full border border-white/10" />
                  <div className="absolute inset-[34%] rounded-full border border-white/10" />
                  <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" />
                  <div className="absolute left-0 top-1/2 h-px w-full bg-white/10" />
                </div>

                <div className="absolute bottom-0 left-0 z-10 w-[58%] max-w-[260px]">
                  <img
                    src="/portraits/isaiah.png"
                    alt="Isaiah Boktor"
                    className="w-full grayscale-[25%] drop-shadow-[0_24px_50px_rgba(0,0,0,.75)]"
                    loading="eager"
                  />
                </div>

                <div className="absolute left-5 top-5 z-20 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-md">
                  <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-200/70">Current focus</div>
                  <div className="mt-2 max-w-[180px] text-sm font-medium leading-snug text-zinc-100">
                    Thermal modeling, equipment reliability, and hardware that survives the real world.
                  </div>
                </div>

                <div className="absolute bottom-5 right-5 z-20 space-y-2 text-right">
                  <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-600">Georgia Tech</div>
                  <div className="text-sm font-medium text-white">Mechanical Engineering</div>
                  <div className="text-xs text-zinc-500">Micro / Nano Technology</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-px border-t border-white/8 bg-white/8">
                <div className="bg-[#0d100f] p-4">
                  <div className="font-mono text-lg text-white">CAD</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-zinc-600">Build-ready</div>
                </div>
                <div className="bg-[#0d100f] p-4">
                  <div className="font-mono text-lg text-white">CAE</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-zinc-600">First-principles</div>
                </div>
                <div className="bg-[#0d100f] p-4">
                  <div className="font-mono text-lg text-white">TEST</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-zinc-600">Evidence-led</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/[0.018]">
        <div className="page-shell py-8">
          <div className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/8">
            {experience.map((item) => (
              <div key={item.company} className="md:px-7 first:pl-0 last:pr-0">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="text-lg font-semibold tracking-[-0.03em] text-white">{item.company}</div>
                  <div className="font-mono text-[10px] text-zinc-600">{item.period}</div>
                </div>
                <div className="mt-1 text-xs text-zinc-500">{item.role}</div>
                <div className="mt-4 flex gap-5">
                  {item.metrics.map((metric) => (
                    <div key={`${metric.value}-${metric.label}`}>
                      <div className="font-mono text-sm text-zinc-200">{metric.value}</div>
                      <div className="mt-1 text-[10px] text-zinc-600">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="page-shell scroll-mt-28 py-20 sm:py-28">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Selected engineering work</div>
            <h2 className="section-title">Evidence, not just outcomes.</h2>
          </div>
          <p className="section-copy">
            Each case study connects the problem, physics, design decisions, validation method, and result.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} featured={index === 0} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link to="/projects" className="button-secondary">
            Explore all {projects.length} projects
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#0a0c0b]">
        <div className="page-shell py-20 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <div className="eyebrow">Signature stack</div>
              <h2 className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">
                Analysis that stays connected to hardware.
              </h2>
              <p className="mt-5 max-w-lg leading-7 text-zinc-500">
                Define constraints → prototype early → measure honestly → iterate → ship clean.
              </p>
            </div>

            <div className="divide-y divide-white/8 border-y border-white/8">
              {capabilities.map((capability, index) => (
                <div key={capability.label} className="grid grid-cols-[36px_1fr] items-center gap-4 py-5 sm:grid-cols-[42px_1fr_auto]">
                  <div className="font-mono text-[10px] text-zinc-700">0{index + 1}</div>
                  <div className="text-sm font-medium text-zinc-200 sm:text-base">{capability.label}</div>
                  <div className="col-start-2 font-mono text-[10px] uppercase tracking-[0.1em] text-zinc-600 sm:col-start-auto">
                    {capability.tools}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-20 sm:py-28">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Portfolio snapshot</div>
            <h2 className="section-title">Depth across the engineering cycle.</h2>
          </div>
          <p className="section-copy">
            Simulation, CAD, build, test, production troubleshooting, and communication—presented as one connected body of work.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-4">
          {snapshot.map((item) => (
            <div key={item.label} className="bg-[#0b0d0c] p-6">
              <div className="font-mono text-3xl tracking-[-0.05em] text-white">{item.value}</div>
              <div className="mt-3 text-sm font-medium text-zinc-200">{item.label}</div>
              <div className="mt-2 text-xs leading-5 text-zinc-600">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-20 sm:pb-28">
        <div className="overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0e0d]">
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            <div className="border-b border-white/8 p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <div className="eyebrow">Leadership + communication</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-white">
                Engineering judgment scales through people.
              </h2>
              <p className="mt-4 leading-7 text-zinc-500">
                Alongside technical work, I build systems for teams, lead multi-chapter operations, and translate complex ideas for broad audiences.
              </p>
            </div>
            <div className="grid sm:grid-cols-3">
              {leadershipMetrics.map((metric) => (
                <div key={metric.label} className="border-b border-white/8 p-7 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                  <div className="font-mono text-3xl tracking-[-0.05em] text-cyan-100">{metric.value}</div>
                  <div className="mt-3 text-sm font-medium text-zinc-200">{metric.label}</div>
                  <div className="mt-2 text-xs leading-5 text-zinc-600">{metric.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell pb-20 sm:pb-28">
        <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.035] p-7 sm:p-10">
          <div className="absolute right-[-12%] top-[-70%] h-[420px] w-[420px] rounded-full bg-cyan-300/[0.08] blur-[110px]" />
          <div className="relative grid items-center gap-7 md:grid-cols-[1fr_auto]">
            <div>
              <div className="eyebrow">Let’s build something serious</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white sm:text-3xl">
                I’m ready for teams that move fast and validate harder.
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-zinc-400">
                If your team cares about proof, polish, and engineering judgment under constraints—this portfolio is built for you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:isaiahboktor@gmail.com" className="button-primary">
                Get in touch
                <span aria-hidden="true">↗</span>
              </a>
              <Link to="/resume" className="button-secondary">
                Resume
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
