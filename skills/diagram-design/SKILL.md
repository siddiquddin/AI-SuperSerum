---
name: diagram-design
description: >-
  Create branded architecture, flowchart, sequence, state machine, ER, timeline, swimlane,
  Gantt, treemap, Sankey, Wardley map, org chart, Venn, pyramid, heatmap, bar, scatter,
  kanban, service blueprint, UML class, database schema, and 40+ more diagram types as
  self-contained HTML/SVG files. 52 visual types. No Mermaid slop. Editorial quality.
  Also imports .drawio, Mermaid, .excalidraw, and PlantUML.
---

# Diagram Design

> Source: diagram-design v2.6 by Cathryn Lavery — integrated into AI Super Serum

Create diagrams as **self-contained HTML files with inline SVG** and an editorial design system.

**52 visual types. Semantic patterns describe behavior. No shadows. No clip art. No Mermaid.**

---

## Philosophy

**The highest-quality move is usually deletion.**

- Every node = a distinct idea. Two nodes that always travel together = one node.
- Every connection carries information. Obvious-from-layout relationships → remove the line.
- Coral is **editorial, not a flag.** 1–2 focal nodes per diagram max.
- Done = nothing can be removed (not everything added).
- **Target density: 4/10.** Above 9 nodes → probably two diagrams.

---

## When to Use

Use for any of the 52 visual types when a reader learns more from a visual than prose.

**Don't use for:**
- Quick unicode diagrams → plain text
- Lists of things → table or bullets
- One-shape "diagrams" → just write the sentence

---

## The 52 Visual Types

### Architecture & Systems
`architecture` · `architecture-delta` · `it-current-state` · `deployment` · `dependency-graph` · `medallion` · `data-flow` · `layer-stack` · `exploded-axonometric` · `axonometric-plan`

### Process & Flow
`flowchart` · `sequence` · `state-machine` · `swimlane` · `steps` · `loop-flywheel` · `event-modeling` · `user-journey` · `service-blueprint` · `story-map`

### Data & Analytics
`er-data-model` · `treemap` · `heatmap` · `bar` · `scatter` · `line` · `waterfall` · `gantt` · `timeline` · `git-graph` · `sankey` · `unit-grid` · `polar-chart`

### Strategy & Planning
`wardley-map` · `quadrant` · `radar-spider` · `kanban` · `requirement-traceability` · `schedule-network`

### Structure & Organization
`org-chart` · `tree` · `nested` · `venn` · `pyramid-funnel` · `block-decomposition` · `uml-class` · `database-schema`

### Specialized
`fishbone` · `sbgn` · `dp-integration` · `dp-security-matrix` · `lifecycle-phase-map`

---

## Output Format

Every diagram is a **single self-contained HTML file**:
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>/* All styles inline — no external dependencies */</style>
</head>
<body>
  <svg><!-- The diagram as inline SVG --></svg>
</body>
</html>
```

**Naming:** `diagram-<type>-<slug>.html` saved in the project root or `docs/diagrams/`.

---

## Style System

Default tokens (customize for your brand):
- Paper: `#f5f5f5` (background)
- Ink: `#2d3142` (primary text/lines)
- Accent/Coral: `#bf4520` (1–2 focal nodes only)
- Font: System sans-serif stack

**Before the first diagram in a new project**, ask:
> *"Customize style? Options: (a) website URL to extract brand colors, (b) paste hex tokens, (c) keep default."*

---

## Import Support

Convert existing diagrams to this format:
- **Mermaid** → paste code, convert to HTML/SVG
- **draw.io / .drawio** → parse XML, re-render
- **.excalidraw** → parse JSON, re-render  
- **PlantUML** → parse DSL, re-render

---

## Rendering Pipeline

1. Parse intent → select visual type
2. Apply style tokens
3. Layout algorithm appropriate to type
4. Render as SVG within HTML wrapper
5. Output single file — open in browser to view
