Chaos Chick | Big Tidy Reminders 0.12.0 | add, finish, undo, edit, settings, saved data | about 15 minutes

How it was run: headless Edge as a phone, real touch events, error log and guard.js log read after every step. Not tried: clock changes, two copies open at once, rotating, locking, the phone back button, a real finger's tremor.

## Breaks, worst first
1. Wrong: for 5 seconds after finishing or deleting a reminder, the Undo toast sits on top of the new-reminder sheet (over the title box and the Once / Weekly / Monthly buttons). Taps on the box land on the toast, so nothing can be typed, and Add with an empty box does nothing.
   Repeat: finish a reminder, tap + within 5 seconds, tap the title box, type. 3 of 3. The event log shows the touch going to `#toast`. Screenshot: the toast covers the box at y 735-803, the box is at y 720-768.
   (Claude first logged this as lost data, because the toast still read "Done: Reload Test" after the add. Storage showed the add never happened. Nothing was lost.)
2. Wrong: a corrupted save opens as an empty list with no message. The bad text is kept aside (`tidy-v1-unreadable`), which is right, but the user sees "Tap + to add something" and thinks the list was wiped. Nothing goes to the guard.js log either.
   Repeat: set `tidy-v1` to `{garbage` with the app closed, open it. 1 of 1.
3. Ugly: Add with an empty or spaces-only title does nothing, with no message (Big Healthy says "Enter a name first"). 2 of 2.
4. Ugly: Title Case also capitalizes text that looks like markup (`<b>bold</b>` becomes `<B>bold</b>`). Shown safely as text.

## What held up
- Markup and an `<img onerror>` title shown as plain text, never run. Titles stop at 80 characters. Emoji and right-to-left text display.
- Sixth reminder refused with a message. Double-tapping Add adds one. Two finishes in a row, then Undo, brings back the right one.
- Every change is saved at once: a reload straight after adding or finishing keeps it.
- Twelve broken save shapes (wrong types, `null`, a number, a string, `[]`) all open without an error.
- Offline: opens, adds, and Sign in says there is no connection.
- No script errors or guard.js entries in the whole run.

CHAOS PASS
