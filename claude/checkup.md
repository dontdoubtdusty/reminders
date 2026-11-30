# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js reminders` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-11-29, v0.11.4)
| Number | Value |
|---|---|
| Total size (no .git) | 128 KB |
| index.html | 31 KB, 306 lines |
| Inline script syntax | OK (node --check) |
| Named functions with no callers | 0 |
| Empty catch blocks | 17 |
| fetch calls without a timeout | 1 (sync) |
| Unreferenced files | none |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 runs) |
| Cold first paint / load (ms) | 752 / 408 |
| Warm first paint / load, avg (ms) | 108 (worst 284) / 105 (worst 253) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.03 / 0.10 / 0.20 |
| JS heap | 0.9 MB |
| DOM nodes after 60 redraws (counts discarded nodes too) | 640 |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data.

## Open list
Nothing open.

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.11.4 | bloat, health, speed | 0.11.5: unreadable save kept | silent reset on a corrupt save (low) |
