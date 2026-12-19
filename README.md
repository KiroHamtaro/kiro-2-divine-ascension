# Kiro 2: Divine Ascension

Independent source snapshot of the published Kiro 2 experimental edition.

- **Play and install (latest version):** https://kirohamtaro.github.io/kiro-2-divine-ascension/docs/ (works offline after the first load). iPhone: open in Safari → Share → Add to Home Screen. Android: open in Chrome → ⋮ → Install app.
- Older preview (not updated from this repo): https://kiro-divine-ascension-preview.ng-hong-wei-9741.chatgpt.site
- Published source revision: `a7ebf436e837637adefde7297672a3c5d7f43cbe`
- The original Kiro 1 repositories and website are separate. Do not replace them with this edition.
- This repository is a source backup, not the live hosting project. Site-specific hosting metadata is deliberately omitted. Browser game saves are not included.

## Free hosting on GitHub Pages

`docs/` is a copy of `dist/` so GitHub Pages can serve it. One-time setup: repo Settings → Pages → Build and deployment → Deploy from a branch → `main`, folder `/docs` → Save. Pages is currently set to the root folder, so the installable game lives at https://kirohamtaro.github.io/kiro-2-divine-ascension/docs/ (if the folder is switched to `/docs`, it moves to https://kirohamtaro.github.io/kiro-2-divine-ascension/). It can be added to a phone's home screen. When `dist/` changes, copy it to `docs/` again and bump VERSION in `service-worker.js` so phones fetch the update.

## Run locally

Serve the `dist/` directory with a static web server (for example, `python -m http.server 8000 --directory dist`) and open the resulting local URL.

## Development checks

```sh
node tests/reliability.test.cjs dist/index.html
node tests/divine.test.cjs dist/index.html
```

For browser-based tests, install Playwright with Chromium and use `python tests/gameplay.py dist/index.html`. Test iPhone Safari and installed home-screen mode separately.

See GAME_DESIGN.md for approved design directions and the production backlog.
