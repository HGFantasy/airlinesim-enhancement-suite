# AGENTS.md

## Cursor Cloud specific instructions

This repository is the **AirlineSim Enhancement Suite (AES)** — a single Chrome/Chromium
**Manifest V3 browser extension** (vanilla JavaScript + vendored jQuery). It is the only
product in the repo.

### Tooling
- Dev tooling uses **pnpm** (see `package.json` scripts): `pnpm lint` (ESLint 10 flat config),
  `pnpm test` (Vitest 4 + happy-dom), `pnpm package` (builds `dist/AES.vX.X.X.zip`).
- There is still **no bundler**: the extension runs from source in `extension/`. Runtime
  dependencies (jQuery 3.7.1 slim, Bootstrap 5 CSS) are **vendored** into
  `extension/js/vendor/` and `extension/css/vendor/`; refresh them with `pnpm sync-vendor`
  after bumping versions in `package.json`. Never edit vendored files by hand.
- jQuery is intentionally kept on 3.x: the content scripts rely on positional selectors
  (`:eq()` etc.) that were removed in jQuery 4. Don't upgrade to jQuery 4 until those are
  ported (the codebase is being ported from jQuery to vanilla JS).
- Content scripts are classic scripts (not ES modules) sharing one isolated world; classes
  like `AES` in `helpers.js` are global. Unit tests load them via
  `tests/load-extension-script.js`. Legacy `content_*.js` files have relaxed lint rules
  (see `eslint.config.js`); new code should go in `extension/modules/` and lint cleanly.

### How to run it (development)
- The extension source lives in `extension/`. Load it via a Chromium browser:
  `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select the
  `extension/` directory. There is no dev server or watch process; reload the extension from
  `chrome://extensions` after editing files.

### Non-obvious caveats
- **Most features only activate on `https://*.airlinesim.aero/*` pages** (see the
  `content_scripts` matches in `extension/manifest.json`). Fully exercising route/inventory/
  fleet features requires a logged-in **AirlineSim** account — an external third-party site
  that cannot be self-hosted or mocked in this repo.
- The Chrome profile in this VM may already have a logged-in AirlineSim session (Smith
  gameworld, airline “B2C Airways”) from previous testing; check before asking for
  credentials. Useful test flow: dashboard → General tab → Schedule panel → “extract schedule
  data” link, then the Route Management dashboard tab and the options-page Data Manager
  should both show the extracted data.
- Data is keyed in `chrome.storage.local` as `server + airline + type` (e.g.
  `smithB2Cschedule`). Beware: different content scripts derive “airline” differently
  (airline code vs. navbar name with spaces stripped), so the same airline can appear under
  two identifiers (e.g. `B2C` from the schedule extractor vs. `B2CAirways` from fleet
  management). The Data Manager's airline dropdown will then list both.
- The **background service worker** (`extension/background.js`) runs `setDefaultSettings()` on
  install, which seeds `chrome.storage.local.settings`. This is the extension's core
  initialization and can be verified without AirlineSim by loading the extension and inspecting
  storage.
- `extension/popup.html` / `popup.js` and `extension/options.html` / `options.js` are standalone
  extension pages usable without AirlineSim (the popup's "Open Options" button opens the options
  page, and the toolbar button opens the popup via `default_popup`).
