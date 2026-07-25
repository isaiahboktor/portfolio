import { lazy, Suspense, useMemo, useState } from "react";
import type { Project } from "../data/projects";

const ThreeModel = lazy(() => import("./ThreeModel"));
const QuantumViewer = lazy(() => import("./QuantumViewer"));

type InteractiveShowcaseProps = {
  project: Project;
};

function supportsWebGL() {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function InteractiveShowcase({ project }: InteractiveShowcaseProps) {
  const [active, setActive] = useState(false);
  const hasQuantum = Boolean(project.quantum);
  const hasModel = Boolean(project.modelGlb);
  const webGlAvailable = useMemo(supportsWebGL, []);

  if (!hasQuantum && !hasModel) return null;

  return (
    <section className="overflow-hidden rounded-[28px] border border-white/10 bg-[#0b0e0d]">
      <div className="flex flex-col gap-4 border-b border-white/8 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <div className="eyebrow">{hasQuantum ? "Interactive simulation" : "Interactive 3D model"}</div>
          <div className="mt-2 text-lg font-semibold tracking-[-0.03em] text-white">
            {hasQuantum ? "Explore the numerical result" : "Inspect the assembly from any angle"}
          </div>
        </div>
        {!active && webGlAvailable ? (
          <button type="button" onClick={() => setActive(true)} className="button-secondary self-start">
            Launch viewer
            <span aria-hidden="true">↗</span>
          </button>
        ) : null}
      </div>

      {active && webGlAvailable ? (
        <div className="min-h-[460px] bg-black/30">
          <Suspense
            fallback={
              <div className="flex min-h-[460px] items-center justify-center">
                <div className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-600">Loading viewer…</div>
              </div>
            }
          >
            {hasQuantum ? (
              <QuantumViewer
                framesPath={project.quantum!.framesPath}
                frameCount={project.quantum!.frameCount}
                height={project.quantum!.height ?? 720}
              />
            ) : (
              <ThreeModel url={project.modelGlb!} />
            )}
          </Suspense>
        </div>
      ) : (
        <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-[#070908] p-6 engineering-grid">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(103,232,249,.09),transparent_45%)]" />
          <div className="relative max-w-md text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.035] text-2xl text-zinc-300">
              {hasQuantum ? "ψ" : "↻"}
            </div>
            <div className="mt-5 text-lg font-medium text-zinc-200">
              {webGlAvailable ? "Viewer loads only when you request it." : "Static fallback active."}
            </div>
            <p className="mt-2 text-sm leading-6 text-zinc-500">
              {webGlAvailable
                ? "This keeps the case study fast for recruiters while preserving the full interactive experience."
                : "WebGL is unavailable in this browser. The project evidence, gallery, and PDF remain fully accessible below."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
