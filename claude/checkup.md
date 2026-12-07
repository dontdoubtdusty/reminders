# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js reminders` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-12-07, v0.11.6; previous run 2026-11-29 in brackets)
| Number | Value |
|---|---|
| Total size (no .git) | 135 KB (128) |
| index.html | 32 KB, 309 lines (31 KB, 306) |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 (0) |
| Empty catch blocks (index.html and its .js files) | 18 (17): push.js gained one |
| fetch calls without a timeout | 1 (1): service worker |
| Unreferenced files | none (none; .nojekyll is for GitHub Pages) |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 772 / 326 (752 / 408) |
| Warm first paint / load, avg (ms) | 89 (worst 236) / 66 (worst 147) (108 w284 / 105 w253) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.02 / 0.10 / 0.20 (0.03 / 0.10 / 0.20) |
| JS heap | 0.9 MB (0.9) |
| DOM nodes after 60 redraws (counts discarded nodes too) | 640 (640) |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
Nothing new. app-check findings (storage persist, error log) are already waiting on the owner (session-log reminder, Nov 29).

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.11.4 | bloat, health, speed | 0.11.5: unreadable save kept | silent reset on a corrupt save (low) |
| 2026-12-07 | v0.11.6 | bloat, health, speed | nothing needed | none new |
