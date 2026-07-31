# SIH visual and template playbook

## Authored-not-generated test

A deck feels authored when its visual objects arise from the project: a crop-disease inference sequence, a hospital allocation queue, a sensor topology, a beneficiary journey, or a real admin workflow. It feels generated when every idea becomes the same rounded cards, stock icons, gradient blobs, and generic laptop mockup.

Pass the noun-swap test: replacing the project name should break most slides.

## Template inheritance

When the user supplies a deck:

1. Render every slide and create a contact sheet.
2. Extract slide size, margins, grid, typefaces, palette, heading/footer rules, logo placements, recurring motifs, and editable placeholders.
3. Mark fixed official elements and verified identity assets.
4. Duplicate the closest source slide frame before replacing content when editability allows.
5. Preserve mandatory headings/pointers even when recomposing the interior.
6. Log deviations caused by legibility, content volume, or missing source assets.

Do not recreate official logos, seals, or mascots. Reuse verified assets from the supplied template or official source.

## Wireframes and screenshots

Use 3-5 screens to demonstrate one end-to-end core task. Connect them with numbered steps or a task path. Show only flows that matter to the problem statement.

- Label conceptual UI as `Concept wireframe`.
- Label authentic product captures as `Prototype` plus version/date when useful.
- Use consistent device frames, crop logic, scale, and annotation style.
- Add callouts only where they explain a decision or prove a requirement.
- Include error/offline/accessibility/admin states when they are central to feasibility.
- Never imply that an AI-generated or conceptual screen is a working product.

## Architecture diagrams

Name real actors, components, data stores, models, protocols/APIs, external systems, trust boundaries, and deployment locations. Show directional connectors only where information or control actually moves. Include offline sync, fallback, consent, audit, or failure handling when relevant.

Avoid a horizontal row of boxes labeled `Frontend -> Backend -> AI -> Database`; it communicates no project-specific reasoning.

## Density and hierarchy

SIH slides often carry substantial information. Use density intentionally:

- one dominant proof object taking roughly half the usable canvas;
- a concise context or evidence rail;
- short, conclusion-led title;
- labels near their marks;
- quiet, precise sources;
- no paragraph longer than about 35 words;
- no body copy below a legible presentation size merely to fit content.

Use whitespace to separate meaning, not to create fashionable emptiness. If a mandatory idea is missing, improve the composition instead of omitting it.

## Layout rhythm for six slides

Use at least four macro-layout families across six slides. One practical rhythm is:

1. restrained identity cover with problem metadata;
2. problem-to-solution split or journey;
3. wide architecture with prototype strip;
4. phased plan plus compact risk table;
5. impact model with beneficiary visual or chart;
6. structured evidence map/source matrix.

Avoid more than one card-grid slide. Never repeat the same title + subtitle + three cards composition on consecutive pages.

## Blocking visual failures

- fake or unverified screenshots;
- decorative AI/robot imagery unrelated to the mechanism;
- an icon for every bullet;
- arbitrary gradients/glows/glass effects;
- equal emphasis on every object;
- unreadable source dumps;
- feature lists with no user flow;
- architecture with generic labels;
- risk tables with trivial mitigations;
- unsupported giant metrics;
- excessive empty areas while mandatory content is absent;
- template style drift or hidden official pointers.
