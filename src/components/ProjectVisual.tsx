import type { CSSProperties } from "react";
import { projectPresentation } from "../data/projectPresentation";

type ProjectVisualProps = {
  projectId: string;
  className?: string;
  compact?: boolean;
};

const accentClasses = {
  cyan: "from-cyan-400/25 via-sky-300/5 to-transparent text-cyan-200",
  amber: "from-amber-400/25 via-orange-300/5 to-transparent text-amber-200",
  violet: "from-violet-400/25 via-fuchsia-300/5 to-transparent text-violet-200",
  lime: "from-lime-400/20 via-emerald-300/5 to-transparent text-lime-200",
  rose: "from-rose-400/25 via-orange-300/5 to-transparent text-rose-200",
  blue: "from-blue-400/25 via-cyan-300/5 to-transparent text-blue-200"
} as const;

function WaferVisual({ compact }: { compact: boolean }) {
  return (
    <div className="relative flex h-full min-h-[240px] items-center justify-center overflow-hidden bg-[#071113]">
      <div className="absolute inset-0 opacity-50 engineering-grid" />
      <div className="absolute left-5 top-5 z-10 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100/70">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_16px_rgba(103,232,249,0.9)]" />
        Representative model
      </div>
      <div
        className={`relative aspect-square ${compact ? "w-[68%]" : "w-[62%]"} rounded-full border border-cyan-100/20 wafer-field shadow-[0_0_70px_rgba(34,211,238,0.18)]`}
      >
        <div className="absolute inset-[8%] rounded-full border border-white/10" />
        <div className="absolute inset-[26%] rounded-full border border-white/10" />
        <div className="absolute left-1/2 top-[-15%] h-[130%] w-px -translate-x-1/2 bg-white/10" />
        <div className="absolute left-[-15%] top-1/2 h-px w-[130%] -translate-y-1/2 bg-white/10" />
        <div className="absolute -left-[15%] top-[30%] h-[14%] w-[42%] rounded-full border border-white/10 bg-zinc-300/10 shadow-inner" />
        <div className="absolute -left-[15%] bottom-[25%] h-[14%] w-[42%] rounded-full border border-white/10 bg-zinc-300/10 shadow-inner" />
      </div>
      <div className="absolute bottom-5 right-5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[10px] text-cyan-100/70 backdrop-blur">
        TEMP + WARPAGE
      </div>
    </div>
  );
}

function QuantumVisual() {
  return (
    <div className="relative h-full min-h-[240px] overflow-hidden bg-[#090711]">
      <div className="absolute inset-0 opacity-40 engineering-grid" />
      <div className="quantum-orbit absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div className="absolute left-[12%] right-[12%] top-1/2 h-px bg-gradient-to-r from-transparent via-violet-300/80 to-transparent" />
      <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-100/70">
        |ψ|² • time evolution
      </div>
    </div>
  );
}

function NanomaterialVisual() {
  const nodes = [
    ["18%", "24%"],
    ["39%", "15%"],
    ["58%", "31%"],
    ["78%", "18%"],
    ["26%", "59%"],
    ["51%", "69%"],
    ["75%", "58%"],
    ["88%", "79%"]
  ];

  return (
    <div className="relative h-full min-h-[240px] overflow-hidden bg-[#07100f]">
      <div className="absolute inset-0 opacity-40 engineering-grid" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <g stroke="rgba(103,232,249,.3)" strokeWidth=".45">
          <line x1="18" y1="24" x2="39" y2="15" />
          <line x1="39" y1="15" x2="58" y2="31" />
          <line x1="58" y1="31" x2="78" y2="18" />
          <line x1="18" y1="24" x2="26" y2="59" />
          <line x1="26" y1="59" x2="51" y2="69" />
          <line x1="58" y1="31" x2="51" y2="69" />
          <line x1="58" y1="31" x2="75" y2="58" />
          <line x1="75" y1="58" x2="88" y2="79" />
          <line x1="51" y1="69" x2="88" y2="79" />
        </g>
      </svg>
      {nodes.map(([left, top], index) => (
        <span
          key={`${left}-${top}`}
          className={`absolute h-3 w-3 rounded-full border border-cyan-100/40 ${
            index % 3 === 0 ? "bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,.75)]" : "bg-zinc-100/70"
          }`}
          style={{ left, top }}
        />
      ))}
      <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100/70">
        Filler network • percolation
      </div>
    </div>
  );
}

export function ProjectVisual({ projectId, className = "", compact = false }: ProjectVisualProps) {
  const presentation = projectPresentation[projectId];

  if (!presentation) return null;

  const visual = presentation.visual;
  const imageStyle = {
    objectPosition: visual.type === "image" ? visual.position ?? "center" : "center"
  } as CSSProperties;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className={`pointer-events-none absolute inset-0 z-10 bg-gradient-to-br ${accentClasses[presentation.accent]}`} />
      {visual.type === "image" ? (
        <img
          src={visual.src}
          alt={visual.alt}
          loading="lazy"
          decoding="async"
          className="h-full min-h-[240px] w-full object-cover transition duration-700 group-hover:scale-[1.025]"
          style={imageStyle}
        />
      ) : null}
      {visual.type === "wafer" ? <WaferVisual compact={compact} /> : null}
      {visual.type === "quantum" ? <QuantumVisual /> : null}
      {visual.type === "nanomaterial" ? <NanomaterialVisual /> : null}
    </div>
  );
}
