# Division Reports — landing-page implementation

**Use this package as the implementation, not as another vague design reference.** This package is standalone and has made no changes to your existing application or backend. It uses React + TypeScript + plain scoped CSS; no AI SDK or API key is used.

## Preview immediately

1. Extract the ZIP.
2. Open a terminal (PowerShell on Windows) in the extracted folder containing package.json.
3. If Python is installed, run **`python -m http.server 4173 --directory dist`** and visit **http://localhost:4173/**. The compiled build is already included. Stop with Ctrl+C.
4. Or run **`npm ci`**, then **`npm run dev`**, and open the local URL Vite prints. Node.js 20+ recommended. `npm run build` creates a fresh dist folder.

Use `?artwork=vector` to preview the editable SVG alternative. Default is the closest source-derived artwork.

The preview has two fictitious school options and three example school years. It demonstrates local selection, navigation and authentication/dashboard callbacks in a message; it does **not** connect to real data, authenticate, or navigate to your current app.

## Files that the coding agent should integrate
- `src/LandingPage.tsx`: reusable functional UI, typed props and events.
- `src/landing-page.css` and `src/fonts/`: scoped responsive CSS and local open-source fonts/licenses.
- `public/assets/`: official unmodified logo; 1920×1080 decorative layers; separate medallions; editable 151-ray SVG; individual interface SVG icons.
- `design-tokens.json`: hand-specified visual tokens and normalized coordinates.
- `reference/approved-reference.png`: the actual approved 1671×941 image (not the implementation guide).
- `reference/original-ray-direction.webp`: earlier ray-direction inspiration, not the final composition.
- `verification/`: real rendered browser screenshots, comparison and test logs.
- `IMPLEMENTATION.md`: precise integration contract and acceptance testing.

Do not replace the current application's backend, routes, report functions or auth code. Do not integrate `src/main.tsx` or `src/preview.css`; these are only the standalone demonstration harness.
