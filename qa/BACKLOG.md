# Improvement backlog (top = next)

Small, safe improvements the automatic QA run may take one at a time when all checks pass.
Never change canon, names, approved art or numbers without the owner.

- [x] Frame-time budget: measure the 95th-percentile frame time in the busiest boss fights (Hell, Void, Fusion All) on a 390×844 page; if over 20 ms, find and trim the heaviest draw step.
  Done 2026-12-19: heaviest step was shadows drawn into the 640×640 offscreen sprite canvas in `lit()`; now clipped to the sprite's own size (visually identical). Headless software-render draw p95: Hell 145→85 ms, Void 138→74 ms, Fusion 75→52 ms. Also applied to Kiro 2.
- [ ] Frame-time follow-up: headless draw p95 is still above 20 ms (software rendering, not a real phone). Measure on a real iPhone/Android in the same fights before trimming anything else; next heaviest steps are hero sprite redraws (Dravoryn, Kiro's orbiting orbs with shadowBlur).
- [x] QA tooling: tier 3 (tall.py / tsoak.py) counts the blocked fonts.googleapis.com request (`net::ERR_TUNNEL_CONNECTION_FAILED`) as a game error in network-restricted sandboxes, so it always reports FAIL there; ignore that one resource error. Also `run_all.sh` uses fixed /tmp files, so never run the two games' checks in parallel.
  Done 2026-12-19: tall.py and tsoak.py now skip only a tunnel-failed console error whose URL is Google Fonts; all other errors still count. Tier 3 passes in the sandbox (11 scenarios + long session). Parallel-run note still applies.
- [x] Bot playtests for difficulty: build `qa/balance.py` that fights each main boss with a fixed build and records time-to-win and damage taken; save results to `qa/balance.json` and report outliers. (Measuring only; no number changes.)
  Done 2026-12-21: `qa/balance.py` (port of Storm Fields' bot; builds its own eval-hooked copy of `dist/index.html`, no setup step). Results (seconds, placeholder target in brackets): Guardian Angel 30 (60), Slime King 35 (75), Demon Lord 10 (90), Seneschal 9.5 (120), Echo of Aurelith 3 (90), Fruited Dravoryn echo 4 (90), Father 40 (150, 1 bot death), the Shadow 72.5 (180, 1 bot death). All beaten, none slow; mid and late bosses fall far under target with the high-kill fixed saves, as in Storm Fields, so the numbers are relative. No numbers were tuned.
- [x] Give "Nimbus" and "The Storm Cloud" dialogue a portrait (reuse the existing cloud art), flagged by `qa/lint.py`.
  Done 2026-12-20: both names map to the cloud portrait in all copies (lint now 5 warnings, colour variants only).
- [x] Review speaker colour variants flagged by `qa/lint.py` (Aurelith, Nyxara, The Masked Host, The Shadow, A Voice); keep intentional ones, unify accidental ones.
  Done 2026-12-20: The Shadow's Heart Trial line used #c08bff, a near-copy of his usual #d48bff; now #d48bff in all copies. Kept as intentional: the finale scene's per-line palette (Aurelith #ffe0a0/#ffe2a0, Nyxara #ffb8e8), The Masked Host's lighter tones in his late talks, A Voice's warmer gold in the trial intro. Lint now 4 warnings.
- [x] Check every menu and overlay fits phone landscape 844×390 (pause, settings, atlas, sanctuary), not just the dialogue box.
  Done 2026-12-20: new `qa/fit.py` (tier 2) opens start menu, settings, pause, World Atlas, game over and New Game+ at 844×390 and 390×844 and fails if a button is off screen sideways, unreachable vertically without a scroll, or a panel top is cut off. All 12 pass in both games (there is no separate sanctuary overlay). Verified it flags a pause panel pushed off screen.
- [x] Offline check: both app links install, cache, and open with the network off after each cache-name bump.
  Done 2026-12-20 by Storm Fields' `qa/offline.py`, which also serves Kiro 2 `docs/`.
- [x] Touch targets: every on-screen button at least 44×44 px on a 390-wide screen.
  Done 2026-12-21: new `qa/touch.py` (tier 2) checks menu, settings, play HUD, pause, World Atlas, a cinematic, game over and New Game+ at 390×844. Only the settings option buttons (40 px tall) and the cinematic Skip button (64×40) were short; both now 44 px in all copies. The play HUD buttons (pause, atlas, abilities, ultimates) already pass.

## Approved ideas
(The owner moves ideas here from `qa/IDEAS.md`. Build top first.)

## Waiting for owner
(Visual changes and proposals that need a yes.)
