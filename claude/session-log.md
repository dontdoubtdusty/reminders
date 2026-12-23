# Session log

## Open reminders
- [S] Phone-test More repeats, 0.19.0 (board, Needs testing); update the app on every synced device (data v2).
- [S] Phone-test Times and snooze, 0.16.0 (board, Needs testing); update the app on every synced device (data v1).
- Phone icon: update requested 2026-12-20 but not installed; it should update the next time the app is opened.

## Sessions
| # | Date | Version | Done | Next |
|---|---|---|---|---|
| 1 | 2026-12-17 | 0.13.0 | Session log started (owner: every project and folder keeps its own, temporary ones too). Earlier sessions are in the root `claude/session-log.md` and its archive. | - |
| 2 | 2026-12-20 | 0.13.1 | Renamed Big Nudgy Reminders (owner decision 2026-12-20): title, header, manifest, notification fallback, sync and push names, backup file name. Storage key, repo and sync id unchanged. bad-shape, unreadable, toast-sheet, app-check PASS. Not committed. | Owner commits and pushes, checks on the phone. |
| 3 | 2026-12-20 | 0.14.0 | Color build 0.14.0: yellow colors with dark text on yellow, graphite done. Checks pass. | Owner reviews the new colors; commit and push the color build only when asked; then the Android widgets plan (Contrast Connie helps). |
| 4 | 2026-12-20 | 0.14.0 | Contrast Connie on the color build: claude/playtests/2026-12-20-contrast-connie-colors.md, CONNIE CAN PLAY; new board (claude/board.md, Board.bat) with the findings in order. Setup file claude/playtests/a11y-setup.js. Color build 0.14.0 committed and pushed (7f2f251); phone icon update requested, not installed yet. | Next session: fix the Connie findings in order (root board card): color bible rules first, rebuild, then this board's Connie cards top down. |
| 5 | 2026-12-21 | 0.14.1 | Connie color fixes, step 2: new palette block from the color bible with the shared two-tone focus ring (`--fr`, `--fh`, `!important`); own field glow removed. a11y-check CLEAN (was 1 focus kind at 1.11:1), close-up looked at; app-check --gate PASS. Not committed. | Owner checks the ring (board, Needs testing); then this board top down. |
| 6 | 2026-12-21 | 0.14.1 | Leaders comparison (all five pillars, speed, coding tricks) covered this app; Catch Up App Upgrade Plan card added to its board with its lines. No app code changed. | Owner decides the rest of the plan's lines (root claude/kit/mobile/catch-up-app-upgrade-plan.md); build approved ones heaviest first after the Connie fixes. |
| 7 | 2026-12-21 | 0.15.0 | Connie step 3 (0.15.0) committed and pushed. | Owner tests the Connie fixes card on the phone (Needs testing); then the Catch Up plan decision rounds |
| 8 | 2026-12-21 | 0.16.0 | 0.16.0 Catch Up L2: optional time on a reminder, notified daily at that time until done, Snooze 15 min and Later today buttons (sw.js calls notify-functions snooze); data v1. Check claude/check-time.js 13/13, app-check PASS. Committed and pushed (0b392c9), live. | Owner phone-tests Times and snooze (Needs testing); update the app on every synced device. |
| 9 | 2026-12-21 | 0.19.0 | 0.19.0 live: daily, every few days and some-days repeats, weak-signal opening, snapshot (Catch Up S1, S2, S13). | Test on the phone (board's Needs testing card); then the next plan or a rest. |
| 10 | 2026-12-22 | 0.19.2 | Test scripts that start Edge now delete the throwaway browser profile on exit, with retries (leftovers had filled C:). Ran after the change: pass, nothing left behind. Pushed (e7c4655); no app change. | Nothing from this. |
| 11 | 2026-12-23 | 0.19.3 | Fonts now ship with the app and are saved for offline use (they came from Google). big-check has no gaps, app-check --gate PASS. | Nothing open from this. |
