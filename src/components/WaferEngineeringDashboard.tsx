import { useId, useMemo, useState } from "react";

type FieldMode = "temperature" | "deformation" | "clearance";
type Placement = "inboard" | "balanced" | "outboard";

const stages = [
  { label: "Load", short: "01", heat: 0.18, time: "00:18" },
  { label: "Heat", short: "02", heat: 1, time: "03:42" },
  { label: "Transfer", short: "03", heat: 0.78, time: "04:10" },
  { label: "Cool", short: "04", heat: 0.36, time: "06:25" }
] as const;

const placementConfig: Record<Placement, { label: string; warp: number; clearance: number; shift: number }> = {
  inboard: { label: "Inboard", warp: 1.2, clearance: 0.46, shift: -0.18 },
  balanced: { label: "Balanced", warp: 0.72, clearance: 0.73, shift: 0 },
  outboard: { label: "Outboard", warp: 0.91, clearance: 0.61, shift: 0.2 }
};

const fieldLabels: Record<FieldMode, { title: string; unit: string; low: string; high: string }> = {
  temperature: { title: "Temperature field", unit: "°C", low: "96", high: "171" },
  deformation: { title: "Out-of-plane deformation", unit: "µm", low: "−91", high: "+91" },
  clearance: { title: "Support clearance margin", unit: "mm", low: "0.30", high: "0.82" }
};

function clamp(value: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, value));
}

function temperatureColor(value: number) {
  const t = clamp((value - 92) / 82);
  const hue = 205 - t * 180;
  const light = 38 + t * 22;
  return `hsl(${hue} 88% ${light}%)`;
}

function deformationColor(value: number) {
  const t = clamp((value + 100) / 200);
  const hue = 225 - t * 205;
  return `hsl(${hue} 78% ${45 + 10 * (1 - Math.abs(t - 0.5) * 2)}%)`;
}

function clearanceColor(value: number) {
  const t = clamp((value - 0.25) / 0.65);
  const hue = 4 + t * 150;
  return `hsl(${hue} 78% ${44 + t * 8}%)`;
}

type FieldPoint = {
  x: number;
  y: number;
  temperature: number;
  deformation: number;
  clearance: number;
};

function buildField(stageIndex: number, placement: Placement): FieldPoint[] {
  const size = 17;
  const stage = stages[stageIndex];
  const config = placementConfig[placement];
  const points: FieldPoint[] = [];

  for (let row = 0; row < size; row += 1) {
    for (let column = 0; column < size; column += 1) {
      const x = -1 + (2 * column) / (size - 1);
      const y = -1 + (2 * row) / (size - 1);
      const radius = Math.sqrt(x * x + y * y);
      if (radius > 1) continue;

      const theta = Math.atan2(y, x);
      const radial = 1 - Math.pow(radius, 1.7);
      const hotX = 0.28 + config.shift;
      const hotY = -0.16;
      const hotspot = Math.exp(-((x - hotX) ** 2 + (y - hotY) ** 2) / 0.11);
      const angular = radius * Math.cos(theta - 0.4);
      const temperature = 96 + stage.heat * (54 * radial + 21 * hotspot + 4 * angular);

      const saddle = 86 * config.warp * stage.heat * radius ** 2 * Math.cos(2 * theta);
      const bow = 12 * stage.heat * (1 - radius ** 2);
      const deformation = saddle + bow;
      const supportInfluence = Math.exp(-((x + 0.48) ** 2) / 0.14) * (0.72 + 0.28 * Math.cos(y * Math.PI));
      const clearance =
        config.clearance -
        0.0018 * Math.abs(deformation) -
        0.085 * supportInfluence * stage.heat +
        0.05 * (1 - radius);

      points.push({ x, y, temperature, deformation, clearance });
    }
  }

  return points;
}

function getPointColor(point: FieldPoint, mode: FieldMode) {
  if (mode === "temperature") return temperatureColor(point.temperature);
  if (mode === "deformation") return deformationColor(point.deformation);
  return clearanceColor(point.clearance);
}

function Metric({
  value,
  label,
  status
}: {
  value: string;
  label: string;
  status?: "good" | "watch";
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-white/[0.035] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="font-mono text-lg font-medium tracking-tight text-white">{value}</div>
        {status ? (
          <span
            className={`mt-1 h-2 w-2 rounded-full ${
              status === "good"
                ? "bg-emerald-300 shadow-[0_0_12px_rgba(110,231,183,.7)]"
                : "bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,.7)]"
            }`}
          />
        ) : null}
      </div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.12em] text-zinc-500">{label}</div>
    </div>
  );
}

export function WaferEngineeringDashboard() {
  const [mode, setMode] = useState<FieldMode>("temperature");
  const [stageIndex, setStageIndex] = useState(2);
  const [placement, setPlacement] = useState<Placement>("balanced");
  const clipId = useId().replaceAll(":", "");
  const field = useMemo(() => buildField(stageIndex, placement), [stageIndex, placement]);

  const summary = useMemo(() => {
    const temperatures = field.map((point) => point.temperature);
    const deformations = field.map((point) => Math.abs(point.deformation));
    const clearances = field.map((point) => point.clearance);
    return {
      maxTemperature: Math.max(...temperatures),
      peakDeformation: Math.max(...deformations),
      minClearance: Math.min(...clearances),
      stability:
        placement === "balanced" ? 28 + stageIndex * 2 : placement === "outboard" ? 17 + stageIndex : 8 + stageIndex
    };
  }, [field, placement, stageIndex]);

  const chart = useMemo(() => {
    const points = Array.from({ length: 12 }, (_, index) => {
      const x = index / 11;
      const base = 101 + 61 * (1 - Math.exp(-4.2 * x));
      const cool = stageIndex === 3 ? 24 * x ** 2 : 0;
      const model = base - cool;
      const measured = model + Math.sin(index * 1.7) * 1.1 + Math.cos(index * 0.62) * 0.35;
      return { x, model, measured };
    });
    const yMin = 96;
    const yMax = 166;
    const asPath = (key: "model" | "measured") =>
      points
        .map((point, index) => {
          const px = 10 + point.x * 80;
          const py = 88 - ((point[key] - yMin) / (yMax - yMin)) * 68;
          return `${index === 0 ? "M" : "L"} ${px.toFixed(2)} ${py.toFixed(2)}`;
        })
        .join(" ");
    return { modelPath: asPath("model"), measuredPath: asPath("measured"), points };
  }, [stageIndex]);

  const fieldMeta = fieldLabels[mode];

  return (
    <section className="overflow-hidden rounded-[30px] border border-cyan-100/10 bg-[#07100f] shadow-[0_28px_90px_rgba(0,0,0,.42)]">
      <div className="flex flex-col gap-4 border-b border-white/8 px-5 py-5 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/70">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.8)]" />
            Interactive representative analysis
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl">
            Wafer-handling thermal digital twin
          </h2>
        </div>
        <div className="inline-flex self-start rounded-full border border-amber-200/15 bg-amber-200/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-100/80">
          Synthetic geometry + values
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1.35fr)_minmax(290px,.65fr)]">
        <div className="border-b border-white/8 p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-medium text-white">{fieldMeta.title}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.15em] text-zinc-500">
                Analytic field • representative substrate
              </div>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-white/8 bg-black/20 p-1">
              {(Object.keys(fieldLabels) as FieldMode[]).map((fieldMode) => (
                <button
                  key={fieldMode}
                  type="button"
                  onClick={() => setMode(fieldMode)}
                  className={`rounded-lg px-3 py-2 text-xs transition ${
                    mode === fieldMode ? "bg-white text-black" : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {fieldMode === "temperature" ? "Temperature" : fieldMode === "deformation" ? "Warpage" : "Clearance"}
                </button>
              ))}
            </div>
          </div>

          <div className="relative min-h-[390px] overflow-hidden rounded-[24px] border border-white/8 bg-black/25 engineering-grid sm:min-h-[500px]">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 640 520" role="img" aria-label={`${fieldMeta.title} visualization`}>
              <defs>
                <clipPath id={clipId}>
                  <circle cx="320" cy="250" r="190" />
                </clipPath>
                <radialGradient id={`${clipId}-shadow`} cx="50%" cy="45%" r="62%">
                  <stop offset="0%" stopColor="rgba(255,255,255,.08)" />
                  <stop offset="75%" stopColor="rgba(0,0,0,.06)" />
                  <stop offset="100%" stopColor="rgba(0,0,0,.5)" />
                </radialGradient>
              </defs>

              <g clipPath={`url(#${clipId})`}>
                <rect x="130" y="60" width="380" height="380" fill="#071113" />
                {field.map((point) => (
                  <rect
                    key={`${point.x.toFixed(3)}-${point.y.toFixed(3)}`}
                    x={320 + point.x * 190 - 13}
                    y={250 + point.y * 190 - 13}
                    width="27"
                    height="27"
                    fill={getPointColor(point, mode)}
                  />
                ))}
                <circle cx="320" cy="250" r="190" fill={`url(#${clipId}-shadow)`} />
                <g fill="none" stroke="rgba(255,255,255,.14)" strokeWidth="1">
                  <circle cx="320" cy="250" r="62" />
                  <circle cx="320" cy="250" r="126" />
                  <path d="M130 250 H510" />
                  <path d="M320 60 V440" />
                </g>
              </g>

              <circle cx="320" cy="250" r="190" fill="none" stroke="rgba(207,250,254,.34)" strokeWidth="2" />
              <path d="M286 439 Q320 424 354 439" fill="#07100f" stroke="rgba(207,250,254,.3)" strokeWidth="1.5" />

              <g>
                <rect x="75" y="165" width="155" height="34" rx="17" fill="rgba(228,228,231,.13)" stroke="rgba(255,255,255,.16)" />
                <rect x="75" y="301" width="155" height="34" rx="17" fill="rgba(228,228,231,.13)" stroke="rgba(255,255,255,.16)" />
                <rect x="76" y="173" width="78" height="18" rx="9" fill="rgba(161,161,170,.24)" />
                <rect x="76" y="309" width="78" height="18" rx="9" fill="rgba(161,161,170,.24)" />
                <circle cx="218" cy="182" r="6" fill="#67e8f9" opacity=".75" />
                <circle cx="218" cy="318" r="6" fill="#67e8f9" opacity=".75" />
              </g>

              <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="10" fill="rgba(212,212,216,.72)">
                <text x="76" y="151">REPRESENTATIVE SUPPORT GEOMETRY</text>
                <text x="476" y="478" textAnchor="end">DISPLAY STAGE {stages[stageIndex].short}</text>
              </g>
            </svg>

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 rounded-2xl border border-white/8 bg-black/45 p-3 backdrop-blur-md">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">{fieldMeta.title}</div>
                <div className="mt-1 text-xs text-zinc-300">
                  {fieldMeta.low} → {fieldMeta.high} {fieldMeta.unit}
                </div>
              </div>
              <div className="h-2 w-32 rounded-full field-legend" />
            </div>
          </div>
        </div>

        <aside className="flex flex-col">
          <div className="grid grid-cols-2 gap-2 border-b border-white/8 p-4 sm:p-6">
            <Metric
              value={`${summary.maxTemperature.toFixed(1)} °C`}
              label="Peak temperature"
              status="good"
            />
            <Metric
              value={`${summary.peakDeformation.toFixed(0)} µm`}
              label="Peak warpage"
              status={summary.peakDeformation < 72 ? "good" : "watch"}
            />
            <Metric
              value={`${summary.minClearance.toFixed(2)} mm`}
              label="Minimum clearance"
              status={summary.minClearance > 0.45 ? "good" : "watch"}
            />
            <Metric value={`+${summary.stability}%`} label="Stability index" status="good" />
          </div>

          <div className="border-b border-white/8 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-medium text-white">Process stage</div>
                <div className="mt-1 font-mono text-[10px] text-zinc-500">{stages[stageIndex].time} elapsed</div>
              </div>
              <div className="font-mono text-xs text-cyan-200">{stages[stageIndex].label}</div>
            </div>
            <input
              aria-label="Representative process stage"
              className="dashboard-range mt-5 w-full"
              type="range"
              min="0"
              max={stages.length - 1}
              step="1"
              value={stageIndex}
              onChange={(event) => setStageIndex(Number(event.target.value))}
            />
            <div className="mt-3 grid grid-cols-4 gap-1">
              {stages.map((stage, index) => (
                <button
                  key={stage.label}
                  type="button"
                  onClick={() => setStageIndex(index)}
                  className={`rounded-lg px-1 py-2 font-mono text-[9px] uppercase tracking-[0.08em] transition ${
                    stageIndex === index ? "bg-cyan-300/15 text-cyan-100" : "text-zinc-600 hover:bg-white/5 hover:text-zinc-300"
                  }`}
                >
                  {stage.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-b border-white/8 p-4 sm:p-6">
            <div className="text-sm font-medium text-white">Support position study</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(Object.keys(placementConfig) as Placement[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPlacement(key)}
                  className={`rounded-xl border px-2 py-3 text-xs transition ${
                    placement === key
                      ? "border-cyan-200/25 bg-cyan-200/10 text-cyan-50"
                      : "border-white/8 bg-white/[0.025] text-zinc-500 hover:border-white/15 hover:text-zinc-200"
                  }`}
                >
                  {placementConfig[key].label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-medium text-white">Model correlation</div>
              <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">Synthetic sample</div>
            </div>
            <svg className="mt-4 aspect-[2/1] w-full" viewBox="0 0 100 100" role="img" aria-label="Synthetic model and measured temperature comparison">
              <g stroke="rgba(255,255,255,.08)" strokeWidth=".4">
                <line x1="10" y1="20" x2="90" y2="20" />
                <line x1="10" y1="54" x2="90" y2="54" />
                <line x1="10" y1="88" x2="90" y2="88" />
                <line x1="10" y1="20" x2="10" y2="88" />
              </g>
              <path d={chart.measuredPath} fill="none" stroke="rgba(244,244,245,.48)" strokeWidth="1.4" strokeDasharray="2 2" />
              <path d={chart.modelPath} fill="none" stroke="#67e8f9" strokeWidth="2" />
              {chart.points.map((point, index) => {
                const px = 10 + point.x * 80;
                const py = 88 - ((point.measured - 96) / 70) * 68;
                return <circle key={`${point.x}-${point.measured}`} cx={px} cy={py} r="1.15" fill="#f4f4f5" opacity={index % 2 ? 0.45 : 0.75} />;
              })}
            </svg>
            <div className="mt-2 flex items-center gap-4 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
              <span className="flex items-center gap-2">
                <span className="h-px w-5 bg-cyan-300" />
                Model
              </span>
              <span className="flex items-center gap-2">
                <span className="w-5 border-t border-dashed border-zinc-400" />
                Sample
              </span>
            </div>
          </div>
        </aside>
      </div>

      <div className="border-t border-white/8 bg-amber-200/[0.035] px-5 py-4 text-xs leading-relaxed text-amber-50/65 sm:px-7">
        Every plotted value and dimension in this interactive demo is synthetic. The analytic temperature gradient,
        localized hot spot, saddle warpage field, support-position comparison, and model-correlation workflow mirror
        the public-safe engineering method—not proprietary TSMC hardware or production data.
      </div>
    </section>
  );
}
