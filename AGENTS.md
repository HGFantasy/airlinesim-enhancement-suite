# AGENTS.md

## Cursor Cloud specific instructions

This repository is the **AirlineSim Enhancement Suite (AES)** — a single Chrome/Chromium
**Manifest V3 browser extension** (vanilla JavaScript + vendored jQuery). It is the only
product in the repo.

### No build / no dependencies
- There is **no package manager, lockfile, bundler, or build step**. jQuery is vendored at
  `extension/js/vendor/jquery-3.7.1.slim.min.js`. Nothing needs to be installed to develop.
- There are **no lint, test, or build commands** defined anywhere (no `package.json`, no CI).
  Do not expect `npm`/`pnpm`/`make` targets to exist.

### How to run it (development)
- The extension source lives in `extension/`. Load it via a Chromium browser:
  `chrome://extensions` → enable **Developer mode** → **Load unpacked** → select the
  `extension/` directory. There is no dev server or watch process; reload the extension from
  `chrome://extensions` after editing files.

### Non-obvious caveats
- **Most features only activate on `https://*.airlinesim.aero/*` pages** (see the
  `content_scripts` matches in `extension/manifest.json`). Fully exercising route/inventory/
  fleet features requires a logged-in **AirlineSim** account — an external third-party site
  that cannot be self-hosted or mocked in this repo. End-to-end testing of those flows is not
  automatable here without a real account.
- The **background service worker** (`extension/background.js`) runs `setDefaultSettings()` on
  install, which seeds `chrome.storage.local.settings`. This is the extension's core
  initialization and can be verified without AirlineSim by loading the extension and inspecting
  storage.
- `extension/popup.html` / `popup.js` and `extension/options.html` / `options.js` are standalone
  extension pages usable without AirlineSim (the popup's "Open Options" button opens the options
  page).
