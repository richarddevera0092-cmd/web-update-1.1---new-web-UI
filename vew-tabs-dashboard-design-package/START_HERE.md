# Division Reports · dashboard design system
This ZIP follows the earlier landing-page method: reference, local assets, reusable TSX/CSS, tokens, compiled preview, actual browser verification, and coding-agent prompt.

## Preview the approved overview design
Extract the package. From the folder containing package.json:
- Ready-built preview: `python -m http.server 4173 --directory dist` then visit http://localhost:4173/.
- Rebuild: `npm ci`, `npm run build`; use the above server or `npm run dev`.
The preview is a **visual fixture only**. Its displayed numbers and filter choices are sample screenshot values, not live records. Buttons demonstrate events; navigation does not fabricate other views or download fake reports. Other views inherit the shared design via integration with the actual application.

## For the coding agent
Start with AGENT_PROMPT.md, then ADOPTION_AUDIT.md, IMPLEMENTATION.md and DESIGN_CONTRACT.md. The agent must audit actual features and only restyle what exists. Do not replace the entire web app with the standalone preview.

- src/DashboardSystem.tsx: shell, view heading, buttons, filters, KPI cards, panels, tables, legend and status values.
- src/dashboard.css + src/fonts: single shared style system.
- src/chart-theme.ts: chart-library-neutral shared styling, semantic colors, tooltip/grid/legend tokens.
- src/charts.tsx: optional dynamic SVG chart primitives (only use where real equivalents exist).
- src/demo.tsx: isolated reference-only fixture; never import into production.
- public/assets: original logo, reconstructed rays, cropped reference photo, editable interface icon set.
- design-tokens.json: typography, colors, spacing and responsive rules.
- reference/approved-division-overview.png: user-approved rebuilt image.
- verification/: screenshots and browser check results.
