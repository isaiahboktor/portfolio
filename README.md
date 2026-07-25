# Isaiah Boktor — Engineering Portfolio

A recruiter-focused engineering portfolio built around complete case studies: problem definition, constraints, analysis, design decisions, validation, and outcome.

## What is included

- Nine engineering case studies across semiconductor equipment, heat transfer, CAD/DFM, robotics, experimental fluids, product design, computational physics, and biomaterials
- Responsive, image-led project index with search and category filtering
- Evidence-rich project pages with metrics, ownership, engineering process, original highlights, galleries, videos, PDFs, and next-project navigation
- Interactive representative TSMC wafer-handling dashboard for temperature, warpage, clearance, process stage, support placement, and model correlation
- Lazy-loaded 3D and quantum viewers with a WebGL fallback
- Route-level code splitting, local fonts, SEO metadata, sitemap, robots file, and structured data

## TSMC confidentiality

The portfolio preserves verified project methods and public-safe outcomes. Geometry, plotted values, tool identifiers, recipes, and production data in the interactive dashboard are synthetic and intentionally different from proprietary equipment. The dashboard labels this distinction in the interface.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production verification

```bash
npm run typecheck
npm run build
npm run preview
```

The site is a Vite + React + TypeScript application configured for Vercel SPA routing.
