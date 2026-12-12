Contrast Connie | Big Tidy Reminders 0.12.0 | keyboard only, deuteranopia and protanopia views, dark and light themes, 320 px | about 10 minutes

How it was run: headless Edge as a phone, Tab / Enter / Space key events, Chrome's colour-blind emulation, contrast-check.js and app-check.js. Not checked: a real screen reader, the phone's own large-text setting (320 px width stands in for about 130%).

## Blockers
None.

## Barriers
1. Focus is nearly invisible on the dark theme. Buttons keep the browser's default outline, which is near-black (`rgb(16,16,16)`) on a near-black page. In the light theme it is clear. Affects keyboard users. Fix: one `:focus-visible` rule with a light or accent outline.
2. Keyboard focus is lost after actions. Picking Weekly in the sheet redraws it and focus jumps back to the top. Finishing a reminder drops focus to the page. The Undo button is then about seven Tabs away, with 5 seconds to reach it. Affects keyboard users. Fix: put focus back on the same control after a redraw, and on Undo (or the next reminder) after a finish.
3. The only way to finish a reminder by touch is a one-second hold that cancels if the finger moves 10 px. Affects people with a tremor. The editor has Delete but no Done. Fix: a "Mark done" button in the editor.

## Rough spots
- Undo lasts 5 seconds, with no way to slow it.
- White titles on the orange end of the tile gradient are about 2.9:1. Titles are large and bold (3:1 needed), so this is just under.
- "WEEKLY" / "MONTHLY" tag: purple on pale purple, 3.98:1 (contrast-check.js).

## What already works
- Keyboard: every control reachable in a sensible order. Enter in the title box adds, Escape closes the sheet, and holding Space or Enter on a reminder's circle finishes it.
- Colour: nothing depends on red versus green; repeats are written as words.
- Reduced motion is honoured (animations and transitions off). No information comes only by sound.
- Every control has a name. Fits 320 px.

CONNIE CAN PLAY
