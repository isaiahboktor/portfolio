export type ProjectMetric = {
  value: string;
  label: string;
  detail?: string;
};

export type ProjectPhase = {
  label: string;
  text: string;
};

export type ProjectPresentation = {
  featured?: boolean;
  accent: "cyan" | "amber" | "violet" | "lime" | "rose" | "blue";
  visual:
    | { type: "image"; src: string; alt: string; position?: string }
    | { type: "wafer" }
    | { type: "quantum" }
    | { type: "nanomaterial" };
  metrics: ProjectMetric[];
  phases: ProjectPhase[];
  role: string;
  evidenceLabel: string;
};

export const projectPresentation: Record<string, ProjectPresentation> = {
  "tsmc-wafer-thermal": {
    featured: true,
    accent: "cyan",
    visual: { type: "wafer" },
    metrics: [
      { value: "17", label: "production tools", detail: "Evidence integrated across the tool set" },
      { value: "≈1–2 °C", label: "model correlation", detail: "Compared with measured equipment data" },
      { value: "2", label: "root-cause tracks", detail: "Thermal alignment and EDX debris analysis" },
      { value: "Python", label: "native model", detail: "Geometry, physics, data, and decision support" }
    ],
    phases: [
      {
        label: "Define",
        text: "Connect wafer temperature history, support geometry, and material behavior to clearance-sensitive equipment events."
      },
      {
        label: "Model",
        text: "Represent heating, cooling, thermal expansion, warpage, support contact, and loading-position effects in one Python workflow."
      },
      {
        label: "Correlate",
        text: "Compare temperature behavior with measured equipment data and separate numerical precision from physical agreement."
      },
      {
        label: "Decide",
        text: "Use the model and EDX evidence together to guide a more robust wafer-placement and corrective-action strategy."
      }
    ],
    role: "Model architecture, Python implementation, production-data integration, correlation, root-cause analysis, and engineering recommendation.",
    evidenceLabel: "Verified engineering work; public visuals use representative geometry and synthetic values."
  },
  "heat-transfer-2d": {
    featured: true,
    accent: "amber",
    visual: {
      type: "image",
      src: "/images/projects/heat-transfer-2d/anisotropic.webp",
      alt: "Anisotropic temperature contour from the finite-volume solver"
    },
    metrics: [
      { value: "6 × 24", label: "selected mesh", detail: "Chosen after grid refinement" },
      { value: "0.0134%", label: "grid change", detail: "Monitored temperature convergence" },
      { value: "10 → 100", label: "W/m²·K sweep", detail: "Right-boundary convection coefficient" },
      { value: "≈200 → 75 °C", label: "modeled response", detail: "Characteristic temperature reduction" }
    ],
    phases: [
      {
        label: "Formulate",
        text: "Write finite-volume energy balances for interior, edge, and corner control volumes under mixed boundary conditions."
      },
      {
        label: "Assemble",
        text: "Generate a reusable m × n matrix system for anisotropic conduction with uniform volumetric heat generation."
      },
      {
        label: "Verify",
        text: "Refine the grid in 50% increments and select the smallest mesh that satisfies the monitored convergence criterion."
      },
      {
        label: "Explore",
        text: "Sweep convection and conductivity ratios to expose the design sensitivity of the temperature field."
      }
    ],
    role: "Finite-volume formulation, MATLAB solver development, parameter sweeps, grid-independence verification, and results interpretation.",
    evidenceLabel: "Solver outputs and report figures."
  },
  "nanomed-capsule": {
    featured: true,
    accent: "violet",
    visual: {
      type: "image",
      src: "/images/projects/nanomed-capsule/capsule-isometric.webp",
      alt: "SolidWorks rendering of the O-ring implant-holder capsule",
      position: "center"
    },
    metrics: [
      { value: "19.30 mm", label: "maximum OD", detail: "Inside a 20.2 mm vessel" },
      { value: "50 mL", label: "vessel format", detail: "Erweka BioDis RRT10 configuration" },
      { value: "M3 × 0.5", label: "metal load path", detail: "Captured stainless hardware" },
      { value: "Open flow", label: "drainage goal", detail: "Media access with secure implant retention" }
    ],
    phases: [
      {
        label: "Constrain",
        text: "Bound the design by vessel clearance, reciprocating motion, implant retention, drainage, and repeated cycling."
      },
      {
        label: "Architect",
        text: "Use an open capsule and compliant O-ring to center the implant while exposing its faces to the dissolution medium."
      },
      {
        label: "Detail",
        text: "Move repeated thread loading into captured metal hardware and create manufacturing-ready assemblies and drawings."
      },
      {
        label: "Validate",
        text: "Define fit, short-cycle, compression, drainage, and inspection checks around the dominant tolerance risks."
      }
    ],
    role: "Requirements translation, SolidWorks architecture, tolerance definition, DFM, drawing creation, and verification planning.",
    evidenceLabel: "CAD renders, section views, and manufacturing packet."
  },
  quantum: {
    accent: "violet",
    visual: { type: "quantum" },
    metrics: [
      { value: "Δt = 0.01", label: "time step", detail: "Time-accurate numerical evolution" },
      { value: "3D", label: "wave behavior", detail: "Probability-density exploration" },
      { value: "120", label: "viewer frames", detail: "Interactive export highlighted in the study" },
      { value: "WebGL", label: "delivery", detail: "Scrubbing and threshold controls" }
    ],
    phases: [
      { label: "Solve", text: "Evolve the Schrödinger equation across controlled barrier cases in MATLAB." },
      { label: "Measure", text: "Extract reflection and transmission responses for comparison between cases." },
      { label: "Export", text: "Convert numerical results into a compact time-series format for the browser." },
      { label: "Interpret", text: "Expose frame, threshold, and display controls so the mechanics remain legible." }
    ],
    role: "Numerical implementation, parameter studies, simulation export, and interactive visualization design.",
    evidenceLabel: "Interactive simulation and project PDF."
  },
  f35: {
    accent: "blue",
    visual: {
      type: "image",
      src: "/images/projects/f35/1.jpg",
      alt: "F-35 CAD and manufacturing project artifact"
    },
    metrics: [
      { value: "SLS", label: "process", detail: "Manufacturability-led geometry" },
      { value: "112° / 12°", label: "fixed angles", detail: "Repeatable assembly alignment" },
      { value: "R0.04 / R0.20", label: "controlled radii", detail: "Transition and fit definition" },
      { value: "DFM first", label: "design rule", detail: "Buildable geometry before visual polish" }
    ],
    phases: [
      { label: "Bound", text: "Translate SLS process limits into wall, transition, fit, and assembly constraints." },
      { label: "Model", text: "Develop the aircraft geometry around repeatable interfaces and controlled transitions." },
      { label: "Integrate", text: "Lock assembly relationships with fixed angles instead of visual alignment." },
      { label: "Review", text: "Evaluate the final model as a manufactured product rather than a display-only CAD exercise." }
    ],
    role: "CAD architecture, DFM constraint definition, interface design, and assembly detailing.",
    evidenceLabel: "3D model, project imagery, and design PDF."
  },
  me2110: {
    featured: true,
    accent: "lime",
    visual: {
      type: "image",
      src: "/images/projects/me2110/1.jpg",
      alt: "Completed ME2110 competition robot",
      position: "center 58%"
    },
    metrics: [
      { value: "$120", label: "build budget", detail: "Full competition system" },
      { value: "< 40 s", label: "course target", detail: "Head-to-head operation" },
      { value: "78 → 157", label: "score progression", detail: "Sprint 3 to final round" },
      { value: "< 11 lb", label: "weight target", detail: "Reliability and controllability" }
    ],
    phases: [
      { label: "Decompose", text: "Break the course into activation, collection, lifting, and manual-reading functions." },
      { label: "Prototype", text: "Iterate mechanisms, pneumatic actuation, pulley routing, and mechanical sorting concepts." },
      { label: "Integrate", text: "Balance speed, sensing, reset time, voltage, budget, and envelope constraints as one system." },
      { label: "Compete", text: "Use match evidence to improve repeatability and more than double the scored result." }
    ],
    role: "Mechanism design, pneumatic and structural integration, prototyping, troubleshooting, and competition iteration.",
    evidenceLabel: "Physical build, CAD model, competition evidence, and project PDF."
  },
  "fire-tornado": {
    accent: "rose",
    visual: {
      type: "image",
      src: "/images/projects/fire-tornado/1.jpg",
      alt: "Fire tornado experimental setup",
      position: "center"
    },
    metrics: [
      { value: "5", label: "geometry settings", detail: "Controlled gap-offset sweep" },
      { value: "5 → 25 cm", label: "test range", detail: "Five-centimeter increments" },
      { value: "Video", label: "measurement", detail: "Tracker-based flame-height analysis" },
      { value: "Non-linear", label: "response", detail: "Optimal gap-ratio hypothesis" }
    ],
    phases: [
      { label: "Hypothesize", text: "Define a non-monotonic link between enclosure opening and swirl-supported flame height." },
      { label: "Control", text: "Hold the rest of the setup constant while sweeping one geometric input." },
      { label: "Measure", text: "Use tracker video analysis for repeatable flame-height extraction." },
      { label: "Connect", text: "Relate the observed trend to openings that amplify swirl in real fire scenarios." }
    ],
    role: "Experimental concept, geometry sweep, measurement approach, modeling, and technical communication.",
    evidenceLabel: "Test imagery, project video, and presentation."
  },
  autospotter: {
    accent: "amber",
    visual: {
      type: "image",
      src: "/images/projects/autospotter/3.jpg",
      alt: "AutoSpotter physical prototype",
      position: "center"
    },
    metrics: [
      { value: "≤ 0.367 s", label: "activation limit", detail: "Safety-driven response requirement" },
      { value: "≈15 ms", label: "pneumatic actuation", detail: "Concept response" },
      { value: "4 / 4", label: "repeatability", detail: "Clip-on-crutch prototype trials" },
      { value: "< $500", label: "cost ceiling", detail: "Practical adoption constraint" }
    ],
    phases: [
      { label: "Require", text: "Turn solo-lifting risk into response-time, portability, weight, compatibility, and cost limits." },
      { label: "Concept", text: "Compare mechanisms that can catch or support a failed bar without a cage-like add-on." },
      { label: "Prototype", text: "Build and exercise physical concepts instead of relying on CAD feasibility alone." },
      { label: "Score", text: "Evaluate repeatability, feasibility, and effectiveness against the defined constraints." }
    ],
    role: "Requirements, concept generation, mechanism design, prototyping, test evaluation, and DFM.",
    evidenceLabel: "Prototype imagery and complete design report."
  },
  "carbon-nano": {
    accent: "cyan",
    visual: { type: "nanomaterial" },
    metrics: [
      { value: "< 1 wt%", label: "CNT percolation", detail: "Commonly reported threshold range" },
      { value: "≈0.3 vol%", label: "graphene threshold", detail: "Reported low-end percolation" },
      { value: "+185%", label: "compressive strength", detail: "0.5 wt% rGO in PCL study" },
      { value: "+150%", label: "modulus", detail: "Relative to neat PCL" }
    ],
    phases: [
      { label: "Survey", text: "Synthesize CNT, graphene, GO, and rGO scaffold literature across bone and osteochondral use cases." },
      { label: "Compare", text: "Map processing choices to electrical, mechanical, sensing, and biological performance." },
      { label: "Translate", text: "Connect material-level metrics to implant-level design opportunities and constraints." },
      { label: "Balance", text: "Frame percolation, reinforcement, dispersion, and cytocompatibility as a coupled trade space." }
    ],
    role: "Literature synthesis, metric extraction, cross-study comparison, and device-level interpretation.",
    evidenceLabel: "Research review and cited presentation."
  }
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  metrics: { value: string; label: string }[];
  summary: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "TSMC",
    role: "PVD Equipment Engineering Intern",
    period: "2026",
    metrics: [
      { value: "17", label: "tools analyzed" },
      { value: "Python", label: "thermal + geometry model" }
    ],
    summary: "Semiconductor equipment modeling, troubleshooting, EDX root-cause analysis, and cross-functional cleanroom engineering."
  },
  {
    company: "Leadec",
    role: "Mechanical Engineering Co-op",
    period: "2025",
    metrics: [
      { value: "$7M", label: "purchase orders" },
      { value: "15+", label: "Navisworks simulations" }
    ],
    summary: "Customer proposals, conveyor-system planning, installation simulation, rework reduction, and engineering automation."
  },
  {
    company: "UPS",
    role: "Operational Technology R&D Intern",
    period: "2024",
    metrics: [
      { value: "500+", label: "Linux configurations" },
      { value: "24", label: "camera tunnels" }
    ],
    summary: "Diagnostic tooling, Power BI visibility, configuration deployment, and mechanical integration for automated inspection systems."
  }
];

export const leadershipMetrics = [
  { value: "20", label: "chapters supported", detail: "Multi-chapter operations and follow-up systems" },
  { value: "80+", label: "episodes produced", detail: "Long-form technical and community communication" },
  { value: "≈250K", label: "channel views", detail: "Audience-building through consistent publishing" }
];
