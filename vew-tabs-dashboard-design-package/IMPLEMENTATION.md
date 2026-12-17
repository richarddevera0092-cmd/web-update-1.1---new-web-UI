# Integration with the existing app

## Scope
This is a reusable React/TypeScript/CSS visual design system with a faithful standalone **Division overview visual fixture**. The actual app repository and other view reference screenshots were not supplied; the system does not claim to implement or know the actual Teacher, School and Report content. Apply the same theme to the real view components. No existing application/backend files have been edited.

1. Read AGENT_PROMPT.md and complete ADOPTION_AUDIT.md from the app source before any edit.
2. Preserve current functions, routes, authorization, report calculations, backend, data contracts and already-implemented landing page.
3. Copy src/DashboardSystem.tsx, src/dashboard.css, src/chart-theme.ts, src/fonts and public/assets to corresponding app directories. Copy src/charts.tsx only if the audit confirms equivalent charts and existing interaction contracts can be preserved. Do not copy demo.tsx, main.tsx, preview.css, package.json, dist or index.html into production.
4. Set assetBase on DashboardShell if using another public asset URL. Default uses Vite BASE_URL + assets; adapt for non-Vite host. CSS font assets are bundled relative to the CSS. Styles are scoped by dv- prefixes; use a full-width layout on the actual dashboard routes. Do not load the demonstration entry point.
5. Feed existing content and event handlers into shared components. No required count of filters, KPI or chart cards. The shell's filters, account and watermark are optional. ViewHeading badges/actions/tabs optional. Panels may wrap existing chart or table JSX.

Example (illustrative adapter only; names must be replaced with actual app code):
```tsx
<DashboardShell nav={existingNavigation} activeNav={realActiveRoute}
  account={existingAccountControl} filters={existingFilters}>
  <ViewHeading title={actualTitle} eyebrow={actualSectionName}
    tabs={existingTabs} activeTab={realActiveTab} action={existingDownloadControl}/>
  {existingMetrics.length > 0 && <MetricGrid metrics={existingMetrics}/>}
  {existingChartNodes.length > 0 && <ChartGrid>{existingChartNodes.map(node =>
     <Panel key={node.id} title={node.title} subtitle={node.subtitle}>{node.chart}</Panel>
  )}</ChartGrid>}
  {existingTable && <Panel title={existingTable.title}>{existingTable.element}</Panel>}
</DashboardShell>
```
Adapt the real components rather than inventing data interfaces just to fulfill example variables. Existing charts should normally keep their renderer and adopt chart-theme.ts visually. Optional SVG examples support data, labels/tone and scale parameters, but do not implement all chart library tooltip/zoom/selection/export features.

## No invented features
The demo screenshot values, illustrative filters, 2025–2026 badge, user role and example visual charts are isolated in src/demo.tsx. A non-existent real element is omitted; no placeholder KPI, chart, tab or school record is created. The classroom photo is optional decorative artwork; use it only if appropriate on real filter panels. Do not create a school-year override, data records or calculations based on the fixture. For an empty real dataset, use the current application's real empty-state behavior. Preserve actual data meanings, period labels, user roles, and calculations. The sample line chart's early-term points were approximated visually and are emphatically not data.

## Build and QA
Run the existing app baseline, inventory current routes/features, implement style components, capture screenshots of all views and tabs, and compare overview against reference/approved-division-overview.png. Compare other views against DESIGN_CONTRACT.md. Verify all charts/table interactions and report outputs, filters, account and role-based routes, downloads, keyboard/focus and responsive states before acceptance. See verification/README.md for standalone tests and known discrepancies.

## Asset provenance
The generated approved reference is 1237×1272. The photo is cropped from the approved reference and enlarged with resampling; no extra actual detail is created. The watermark is a reconstructed SVG, inferred from visible ray angles and uneven lengths behind translucent cards; hidden details are necessarily approximated. The supplied 960×960 logo.webp is copied unchanged. Editable icons are approximations. The approved reference is not loaded as a fullscreen background and all text, controls, charts and tables are actual DOM/SVG elements.
