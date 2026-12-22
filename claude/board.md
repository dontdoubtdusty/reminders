# Big Nudgy Reminders board

## Doing
## Needs testing
- **More repeats, 0.19.0** [Catch Up S1, S2, S13]: built, not pushed. On the phone: a Daily, an Every 3 days and a Some days (two weekdays) reminder; hold each done and read when it comes back; a timed one still notifies on its day. Open it on a weak signal (it should open from the phone in about 1.5 s), and close and reopen: the start screen should be there at once.
- **Done from the Suite, 0.17.0** [Catch Up M7]: live 2026-12-21. On the phone: leave Big Nudgy open, mark a reminder Done on the Suite's Home card, come back: it's done here and stays done after you edit another one. Check: `node suite/claude/check-quick.js <GitHub folder> <empty folder>` (the Nudgy lines).
- **Times and snooze, 0.16.0** [Upgrade, plan L2]: server deployed and app pushed 2026-12-21. On the phone: give a reminder a time a few minutes ahead; the notification comes at that time with **Snooze 15 min** and **Later today**; tap Snooze and it comes back 15 minutes later; tap the notification itself and that reminder opens. Swipe one away and check it comes again the next day. Sync: update the app on every device (data version 1).
- **Shared focus ring, 0.14.1** [Accessibility]: check on the phone with a keyboard (or by Tab in a browser), dark mode: Add, Settings, a reminder and its tick each show a light ring with a dark edge. a11y-check CLEAN (was 1.11:1).
## Up next
- **Yellow "Big" faint on white** [Looks]: the wordmark's yellow Main on the light header; logos are exempt, owner decides.
- **Accessibility from award-winning apps** [Accessibility]: after the Connie cards. Steps for this app: 1 Easier to use panel, 2 read aloud from a notification, 3 time left as a draining bar, 4 high contrast, 5 landscape, 7 overdue not by color alone, 8 gentle wording (missed), 9 vibration (done). Plan, heaviest first: GitHub root `claude/kit/mobile/accessibility-plan.md`.
- **Catch Up App Upgrade Plan** [Upgrade]: the owner approves or rejects each line, then the approved ones get built heaviest first. Lines for this app: shared L1 S1 S2 T1 T2 T3; own L2 time on a reminder with snooze, S13 more repeats, S14 add by typing a phrase, S15 voice add. Plan and decisions: GitHub root `claude/kit/mobile/catch-up-app-upgrade-plan.md`. Remove this card when the plan is archived.
## Ideas
