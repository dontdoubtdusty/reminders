Contrast Connie | Big Nudgy Reminders 0.14.0 (color build, not committed) | the reminder list in light and dark, keyboard focus, deuteranopia and protanopia, after the move to the color bible | about 15 minutes

How it was run:
- `app-check.js reminders`, plain and with `--vision deuteranopia` / `--vision protanopia`.
- `a11y-check.js reminders --setup claude/playtests/a11y-setup.js`. The setup adds five reminders: one-off, weekly and monthly, with one done for now. The check covers light and dark, and 25 Tab stops with the focus mark measured against what is behind it.
- `contrast-check.js` on the CSS.
- Every close-up was looked at before this was written.

## Blockers
None.

## Barriers
1. **Focus is nearly invisible in dark mode (still there from 2026-12-12).** There is no `:focus-visible` rule, so buttons keep the browser's default ring: near-black `#101010` on the dark page, 1.11:1. The close-up of the focused Add button shows no ring you can see. Settings is the same.
   - Who: keyboard users.
   - Smallest fix: one `:focus-visible` rule with a light or text-colored outline.

## Rough spots
1. In the wordmark, the yellow "Big" (Main `#e0a800`) is faint on the white header in light mode. Logos are exempt from the contrast rules, so this is a looks question for the owner, not a failure.

## Still there from 2026-12-12 (not re-run this time)
- Focus is lost after a redraw: after picking Weekly, and after finishing a reminder.
- Finishing a reminder by touch is a one-second hold that cancels if the finger moves 10 px. The editor has no Done button.
- Undo lasts 5 seconds.

## What already works for her
- Every text pair passes in both themes. Yellow tiles carry dark text, `#3a2c00` on `#ffd43b`, 9.6:1. contrast-check flags the dark-mode WEEKLY and MONTHLY tags at 1.23:1, but that pairs them with the page. The close-up shows they sit on the yellow tile and read clearly.
- Repeats are written as words. Nothing relies on color. The color-blind views read the same.

## Not checked
- a real phone
- Android's font size setting
- TalkBack
- focus after a redraw
- holds and timing

CONNIE CAN PLAY
