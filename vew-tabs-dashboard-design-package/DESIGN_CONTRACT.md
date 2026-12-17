# Cross-view visual contract
Applies to Division overview, Teacher view, School view, Report and all real subtabs. The exact layout of non-overview views is not known; they inherit design tokens and patterns, not the overview's data or controls.

## Foundation
- One dashboard scope (.dv-root); do not alter the existing landing-page theme or global app styles outside this scope.
- Deep navy background, subdued watermark (original seal, variable-length gold/bronze rays), restrained translucent surfaces, thin cool borders. No bright gradients behind data.
- Inter body/labels, Montserrat titles; use shared CSS typography roles. Do not size chart legends differently on different routes. Numbers use tabular alignment.
- Reuse .dv-panel, .dv-content-panel, .dv-panel-heading, .dv-metric, .dv-field, .dv-button, .dv-tabs, .dv-table, .dv-legend. Same radii, gaps, padding and muted subtitles. A panel combines title, optional meaningful subtitle and actual content.
- Layout: four KPI columns on desktop when real KPI count warrants it, two on tablet/mobile; chart columns 1.42:1 for overview, stack at tablet width. Adjust real module count and table widths to fit. Keep reusable table scroll wrapper.
- Navigation and tabs use actual route/action state. Gold active selection and primary action; outline secondary; preserve disabled states and focus rings.
- Use semantic headings, visible labels, readable contrast, keyboard traversal, real empty/loading/error states. No fabricated information or decorative placeholder widgets.

## Charts — apply to existing library
- Import chart-theme.ts, or map its values to the app's existing library. Do not install a new package if existing library works. Maintain chart interactivity, accessible labels, legends, units, series, axis domains, thresholds, value formatting, scales and existing data semantics.
- Consistent line thickness 2 design units, marker radius around 3.4, restrained gradient fill only where area fill makes sense. Gridlines muted blue-gray, no strong grid/outer chart border. Doughnut ring ~0.66 inner-radius ratio if chart already doughnut. If existing chart is pie, preserve pie; no conversion to invent a dimension.
- Bars modest top rounding and optional same-hue vertical gradient. Use actual chart comparisons and threshold; do not truncate a zero-based percentage axis merely to match illustrative image.
- Use same color for same semantic series across equivalent charts, not by index: Division blue; Elementary teal; Secondary gold; mastery bands Advancing teal, Benchmarking blue, Connecting gold, Developing orange, Emerging red. If current application's official category/color scheme differs, preserve semantic scheme and standardize its visual implementation consistently.
- For unrelated series, assign a stable key-to-color mapping after audit; do not reuse mastery colors as new categories/thresholds. KPI accent colors indicate category, not an invented judgment. Red/amber/green status only when an existing definition supports it.
- Passing rates and percentages must use honest scales. Show true values and matching axes; never inflate lengths of progress bars because the reference depicts roughly half-width for ~22%.
- Pie/doughnut total must be a sum of actual compatible parts, not hardcoded reference total; preserve meaning and zero-category handling. Keep data labels/tooltip/empty states real.
- Tables: uppercase subdued header, aligned columns, tabular numbers, subtle dividers, existing status dot only if backed by an existing status field. Preserve filters, sorting, pagination, access, download and virtualization.
- Existing chart library remains authoritative for accessibility and interaction. SVG preview primitives are optional presentational examples, not a replacement for full-featured interactive charts.

## Cross-view QA matrix
Compare heading, panel heading, badge, sidebar control, primary button, tab, KPI value, graph header/legend/axis/tooltip, table header/row styles across real views. Use screenshots of existing and adapted app. On 1920px, 1366px, 768px and 390px verify no card overlap or clipped controls. Check all routes and existing tabs; a route without a chart should not gain a chart just for consistency.
