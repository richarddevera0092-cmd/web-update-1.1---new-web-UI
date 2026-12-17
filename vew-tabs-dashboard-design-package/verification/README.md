# Verification report
The standalone React fixture, not the user's existing app, was built and rendered in Chromium via Playwright. Screenshots are full-page; desktop height is scaled to the approved layout rather than stretched to viewport height.

- overview-reference-size.png: actual 1237×1272 target-width render.
- overview-1920.png: desktop width 1920, full-page screenshot.
- overview-1366.png: desktop width 1366, full-page screenshot.
- overview-768.png: tablet layout.
- overview-390.png: mobile layout (scrolling chart/table containers).
- reference-vs-render.png: side-by-side reference and actual render.
- browser-checks.txt: verified dimensions, controls and errors.

Build: TypeScript and Vite succeeded. Browser checks: 8 sample metric cards; 3 sample table rows; term selector and Reset; demo Download report and Teacher view callbacks; no document horizontal overflow at 1920/1366/768/390; no observed browser JS errors or HTTP errors. No other view can be verified without the actual source repository. The integration agent must use the provided audit and verify live filters, roles, reports, charts and data in all routes.
 
Visual comparison: desktop grid geometry is close to the reference, the official unmodified logo replaces the generated seal, watermark rays and decorative icons are approximated, classroom crop is source-derived and enlarged, panel glow/translucency and glyph spacing are approximate. The donut segment proportions use the actual fixture counts, and passing-rate progress fills are true percentages of 100 (reference has exaggerated lengths). Early term data points are inferred visually for preview only; the bar preview uses a cropped 40–85 axis to resemble the image (aria-label discloses scale), but production chart scales must retain the existing real semantics and appropriate labels. Other routes and mobile layouts have no separate approved source images and therefore use shared styling/adaptations, not claimed exact mockups.
 
To rerun: npm ci, npm run build, serve dist at localhost:4173, install Playwright separately or npm install --no-save playwright and npx playwright install chromium. Run node tools/verify.cjs from package root. Screenshots will overwrite the bundled screenshots.
