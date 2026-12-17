# Integration instructions

## 1 — File placement (existing React/Vite application)

Copy only `src/LandingPage.tsx`, `src/landing-page.css`, `src/fonts/`, and the contents of `public/assets/` into the corresponding locations of your existing application. Keep the relative import paths. If your project's asset folder is different, pass `assetBase` (for example `/landing-assets`) and update the copied folder accordingly. The component defaults to Vite's BASE_URL + assets. For a non-Vite host, replace that default with your public path. Font files are resolved relative to CSS by the bundler. Do not replace your package.json, app entry point, Vite config, auth or server files with the demo's.

Use a full-width wrapper with no inherited page padding or max-width; the component owns its own hero layout. Remove previous landing-only styles that conflict with it, not global styles needed by other screens. Ensure the landing route renders this component in the same place as the previous landing page.

## 2 — Data and routing adapter

```tsx
import LandingPage from './LandingPage';

// In the existing landing screen. Replace illustrative function names below
// with existing application handlers. No backend changes are required.
<LandingPage
  schools={schoolsFromExistingData.map(s => ({id: String(s.id), name: s.name}))}
  schoolYears={existingSchoolYearLabels}
  activeView="division"
  onNavigate={view => existingNavigateToView(view)}
  onSignIn={() => existingSignIn()}
  onOpenDashboard={({ division, schoolId, schoolYear }) =>
    existingOpenDashboard({ division, schoolId, schoolYear })
  }
/>
```

These are example names, not a claim about your existing repository. Inspect the actual source and adapt the callbacks. Preserve existing auth gates, validation, state, routes, IDs and school filtering. The Division field is read-only and always displays Pangasinan II. Schools come from the `schools` prop; no real school records are supplied. A blank school sends null to mean division-level overview; if your existing app expects a different sentinel, map null at the integration boundary. The school-year label defaults to 2026–2027 (en dash), always included as the first available value. Provide the real school years; normalize display labels/IDs in your adapter if the data layer uses numeric IDs or hyphens. This component emits display year text, not a database ID.

## 3 — Visual implementation and why

The screenshot is flattened. An exact editable decomposition into original layers is not available. Default desktop mode therefore reuses the actual decorative artwork, carefully masking all text and controls and masking the generated seal center. It renders the 960×960 original logo above that center. The lower decorative ribbons are independently extracted from the screenshot and displayed as a separate transparent layer. These assets are FHD-sized lossless WebP where transparency is required; their effective original detail remains limited by the 1671×941 input. Neither the complete reference image nor guide is used as the page background. No text, buttons, navigation or dropdowns are baked into the active interface.

`sunburst.svg` contains 151 individually editable vector paths, 139 detected from warm-colored angular peaks in the approved reference and 12 interpolated for gaps caused by the seal, icons, cropping or other occlusions. It retains variable colors and uneven lengths, not equal rays. It is an approximation, not the original vector source. The default desktop source-derived artwork preserves the observed visible rays and medallions more faithfully than a vector redraw. Set `artworkMode="vector"` for an editable rays + separate medallions composition; mobile uses this automatically. Some rays in the source have non-radial offsets and lighting that the editable vector cannot reproduce. Ribbons remain source-derived in both modes.

## 4 — Coding agent acceptance checklist

- Run the existing application's build before and after integration.
- Check actual sign-in, dashboard navigation and all view routes against existing behavior.
- At 1920×1080 compare the new screenshot to reference/approved-reference.png resized to 1920×1080. Then compare to verification/desktop-1920.png for the expected implementation.
- Check title, descriptor, 3 fields, yellow CTA, header positions and asset alignment. Do not replace the ray artwork with a generic gradient, evenly spaced lengths or a different icon set.
- Confirm the official seal loads and there is no underlying generated logo visible.
- At 1366×768 and 390×844 verify no horizontal clipping, control usability, and responsive stacking.
- Use the existing school list and school year data. Verify selecting real values sends the correct underlying IDs to the existing reports.
- Verify keyboard tab navigation, visible focus, and accessible input labels.
- Avoid changes to backend, data model, Gemini setup, authentication or report computations.

## 5 — Visual discrepancies and remaining limitations

- The original official logo is deliberately different from the generated seal in the approved reference (letter shape, book, color, inner graphic and contour). It is the supplied file, unretouched.
- Title and body font approximations are Montserrat and Inter respectively; the flattened image does not expose its original font. Small differences remain in the second title line and individual glyphs, header icon shapes, label spacing, button gradient and glow.
- The navy base underneath live text is reconstructed. Left-side dotted accents fade into it; some source ring fragments behind the text and button were removed, and subtle transitions at the artwork mask edge may be visible.
- The default desktop keeps the visible source rays and icons; the alternate SVG does not exactly reproduce the source's glow or occluded portions. The mobile composition is a responsive adaptation, not a supplied mobile design.
- Desktop is designed for 16:9. Other wide viewport ratios keep the art proportional in a 16:9 stage rather than stretch it. On small screens the illustration stacks below controls, and vertical scrolling is expected.
- Standalone testing checks callback behavior with sample data; real app integrations are not verified because the existing repository was not supplied.

## 6 — Rebuilding decorative assets (optional)
`tools/prepare_assets.py` uses the archived reference screenshot and requires Python, Pillow, NumPy and SciPy. The original logo is already included untouched. `tools/create_icons.py` writes editable interface glyph SVGs. Both scripts are optional; the ready-to-use assets are included.
