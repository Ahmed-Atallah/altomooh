# ALTOMOOH V14 — Obsidian & Aurum

A premium identity layer for `ALTOMOOH_V13_Studio.html`. No app logic or saved data is touched.

## Install (2 lines)
Upload every file in this folder next to your HTML, then add this just before `</head>`:

```html
<link rel="stylesheet" href="altomooh-v14.css">
<script defer src="altomooh-v14.js"></script>
```
(The script adds the manifest, icons and theme tags itself. The `<link>` line only prevents a flash of the old style.)

Serve over **HTTPS** — required for install, offline mode and notifications.

## Files
- `altomooh-v14.css` — design system (colour, type, surfaces, buttons, nav, dialogs)
- `altomooh-v14.js` — logo, splash, home progress ring, timer dial, nav icons, install button, `?go=` shortcuts
- `manifest.webmanifest`, `sw.js` — installable app + offline shell (replaces the old `sw.js`)
- `icons/` — 192, 512, maskable 512, Apple touch icon, SVG favicon

## Identity
- Mark: an arch (the doorway / ambition) holding three rising bars (progress)
- Palette: Obsidian `#06080C` · Surface `#0F131B` · Ivory `#F5F0E6` · Aurum `#E6BD72` → `#F8E2AD`
- Type: Inter + IBM Plex Sans Arabic (falls back to system fonts). Arabic is never letter-spaced.
