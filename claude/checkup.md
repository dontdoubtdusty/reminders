# Checkup results

Procedure: root `claude/checkup.md`. Bench: `node suite/claude/bench.js reminders` (headless Edge; shared by all Big apps). Save check: `node suite/claude/check-unreadable.js`.

## Baseline (2026-12-21, v0.19.0; last run 2026-12-07, v0.11.6)
| Number | Value | Last run |
|---|---|---|
| Total size (no .git) | 183 KB | 135 KB |
| index.html | 42 KB, 392 lines | 32 KB, 309 lines |
| Inline script syntax | OK (node --check) | OK |
| Named functions with no callers | 0 of 48 | 0 |
| Empty catch blocks (index.html and its .js files) | 24 (index 4, push 7, sw 1, shared 12) | 18 |
| fetch calls without a timeout | 1: the Snooze POST in `sw.js` (falls back to showing the reminder again) | 1 (service worker) |
| Shared files vs kit masters | sync, feedback, guard, push, net identical (guard.js only differs in line endings on disk) | not checked |
| Unreferenced files | none | none |
| TODO/FIXME, console.log, debugger | 0 / 0 / 0 | 0 / 0 / 0 |
| Start-up errors and warnings | 0 (5 opens) | 0 |
| Cold first paint / load (ms) | 884 / 456 | 772 / 326 |
| Warm first paint / load, avg (ms) | 135 (worst 332) / 121 (worst 319) | 89 (worst 236) / 66 (worst 147) |
| R() redraw avg / p99 / worst (ms, 300 calls) | 0.03 / 0.10 / 0.20 | 0.02 / 0.10 / 0.20 |
| JS heap | 1.0 MB | 0.9 MB |
| DOM nodes after 60 redraws | 652 | 640 |
| app-check (CPU 4x slower) | PASS | new |
| check-small / check-time / check-toast-sheet | ALL PASS / PASS / PASS 3 of 3 | toast-sheet PASS |
| check-unreadable / check-bad-shape | PASS 7 of 7 / PASS 48 of 48 (all apps) | PASS |

Speed measured on the PC in headless Edge with the app's seed data, not a phone and not real data. No phone was attached. Feature checks take `<app folder> <empty output folder>`; run without them they stop at once with a "path" error, which is not a failure of the app.

## Open list
1. Warm load avg 66 to 121 ms and worst 147 to 319 ms since 0.11.6. Still fast; one bench run, so re-measure next time before reading anything into it.
(Fixed 2026-12-22 in 0.19.1: a broken backup no longer replaces the data (check: suite/claude/check-bad-backup.js).)
(Fixed 2026-12-22 in 0.19.2: the Snooze POST gives up after 10 s and shows the reminder again (check: suite/claude/check-snooze-timeout.js, fails on 0.19.1).)

## Log
| Date | Version | Parts | Fixed | Worst finding |
|---|---|---|---|---|
| 2026-11-29 | v0.11.4 | bloat, health, speed | 0.11.5: unreadable save kept | silent reset on a corrupt save (low) |
| 2026-12-07 | v0.11.6 | bloat, health, speed | nothing needed | none new |
| 2026-12-21 | v0.19.0 | bloat, health, speed | nothing zero-risk found | warm load slower (one run) |
