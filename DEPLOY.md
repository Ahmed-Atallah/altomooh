# Free launch (no accounts) — GitHub Pages or Cloudflare Pages

This folder is a plain static site: `/` is the landing page, `/app/` is the installable app.
Data stays on each user's device (Settings → export/import for backups). Accounts and sync are switched off
(`app/config.js` → `cloud:false`); the code for them is still in the app.

## Option A — Cloudflare Pages (recommended: free, HTTPS, fast)
1. dash.cloudflare.com → Workers & Pages → Create → Pages → **Upload assets**.
2. Name the project (the address will be `name.pages.dev`), drag this whole folder in (or the zip's contents), Deploy.
3. Open the address on your phone → Add to Home Screen / Install.
To update later: Create a new deployment with the new folder.

## Option B — GitHub Pages
1. Make a repository (or use your existing `altomooh`). WARNING: copying these files over an existing site replaces it.
2. Put the *contents* of this folder at the repository root (index.html at the top, `app/` next to it, keep the `.nojekyll` file).
3. Settings → Pages → Deploy from a branch → `main` / root. The address is `https://<user>.github.io/<repo>/`.
Everything uses relative paths, so the sub-folder address works.

## After publishing — check on your phone
- The landing page opens and "Open the app" goes to /app/.
- The welcome screen appears the first time; create a project and task; run a session; export a backup.
- Install to the home screen and reopen it from there.
- Tapping the account button says accounts are coming soon (expected).

## Later: turn accounts on
Deploy the server build (see README.md), keep `app/config.js` as `cloud:true`, set the real domain and e-mail provider.
