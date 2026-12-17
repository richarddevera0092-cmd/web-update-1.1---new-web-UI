# Visual and functional verification

Actual Chromium browser screenshots were captured from the Vite production build, via Playwright with a local HTTP server. `desktop-1920.png` is the 1920×1080 reference-mode implementation; `desktop-1366.png` is the 1366×768 implementation; `mobile-390.png` is the full-page view using a 390×844 viewport; `vector-alternative.png` is a 1920×1080 alternate composition. `reference-vs-render.png` places the approved image and actual implementation side by side at equal 1280×720 dimensions.

Checks performed:
- TypeScript compile and Vite production build succeeded.
- Division value is Pangasinan II and read-only.
- Default school year is 2026–2027.
- Selecting the second sample school and 2027–2028 emitted the selected ID and year, with the fixed division.
- Sign-in and teacher view buttons called the demonstration callbacks.
- At 390px, document width equals viewport width (no horizontal overflow).
- No browser page errors or HTTP 4xx/5xx responses were observed.
- Final desktop and mobile visual outputs inspected; see IMPLEMENTATION.md for differences from the reference.

To reproduce: run npm ci, npm run build, then serve dist at localhost:4173. Install Playwright in a separate test environment (or npm install --no-save playwright and npx playwright install chromium). Run node tools/verify.cjs from the package root; screenshots overwrite verification copies. This script is provided as a portable equivalent of the checks performed in the build environment. Existing app integration and actual routes/auth/data are not tested.
