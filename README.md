# Big Nudgy Reminders

Five things to remember, and no more. It's part of the Big apps, alongside [Big Minty Finances](https://github.com/dontdoubtdusty/budget), [Big Saucy Recipes](https://github.com/dontdoubtdusty/cooking), [Big Skinny Health](https://github.com/dontdoubtdusty/diet), [Big Shiny Rounds](https://github.com/dontdoubtdusty/cleaning), [Big Healthy Habits](https://github.com/dontdoubtdusty/habits) and [Big Tidy Home](https://github.com/dontdoubtdusty/backroom-cleanup). You can also open it inside [Big Juicy Suite](https://github.com/dontdoubtdusty/suite), which holds all of them except Big Shiny Rounds in one place. It's one file (`index.html`) with no build step and no server.

## Features

- Opens straight to a big, bold list of up to five things, with a big plus button to add another
- Five slots. When they're all used, you finish or delete one before adding another. Empty slots show as dashed outlines.
- Each reminder is a title, listed in the order you added it, and an optional time. Every word is capitalized when you save it.
- To mark one done, hold it down for a second. A bar fills the reminder while you hold (let go early and it drains back), then the phone buzzes and it pops. You can also open it and tap **Mark done**. A one-off reminder is then gone.
- Recurring reminders repeat daily, weekly, monthly, every few days (2 to 60), or on the weekdays you pick (like Mon and Thu). Mark one done and it hides, then comes back 7 days or 1 month after the day you ticked it. While it's away it still holds its slot, and a line under the list says how many are coming back later.
- Tap a reminder to rename it, change how it repeats (including turning a one-off into a recurring one), or delete it.
- Undo for anything you mark done or delete, for 10 seconds afterward (it waits while your finger or the keyboard is on it)
- Notifications, if you want them (**Settings > Notifications**): a **daily digest** at a time you choose, listing what's on your list, or a **random** nudge at a surprise moment inside a time window you choose, naming one reminder. The nudge goes through every reminder before repeating one, and never sends the same one twice in a row unless it's the only one due. Both are skipped when nothing is due. They work when the app is closed, need you to be signed in to sync, and on iPhone only work from the Home Screen app. On Android, if you also install other Big apps on your home screen, allow notifications for each of them (phone **Settings > Apps >** the app **> Notifications**): opening one that isn’t allowed makes Chrome switch notifications off for every Big app.
- A reminder with a time (**Notify me at**) gets its own notification at that time every day it's on your list, until it's done, as long as notifications are on. The notification has **Snooze 15 min** and **Later today** buttons (3 hours later, but not past 10 pm); swipe it away and it comes back the next day at its time; tap it to open that reminder. This works even with the daily digest set to Off.
- Light, dark and automatic themes, plus a Day/Night option that switches to dark at 6pm and back to light at 6am
- Light haptic ticks when you save, delete, finish or toggle something, and buttons that visibly press in on every tap. Turn haptics off under **Settings > Haptics**.
- Backups you can share, download and import, with a weekly reminder
- Optional sync across devices with an email sign-in

## Using it

Turn on GitHub Pages for this repo (**Settings > Pages > Deploy from a branch > `main` / root**) and open the link it gives you. You can also open `index.html` straight from your computer, but installing and offline use only work from the GitHub Pages link.

### Install it as an app

- **iPhone or iPad (Safari):** tap Share, then **Add to Home Screen**.
- **Android (Chrome):** tap the menu, then **Install app** (or **Add to Home screen**).
- **Computer (Chrome or Edge):** click the install icon at the right end of the address bar.

Once it's installed, it opens full screen with its own icon and works without an internet connection.

### Files

| File | What it does |
| --- | --- |
| `index.html` | The whole app |
| `sync.js` | Optional sync across devices (shared by all the Big apps) |
| `push.js` | Notifications when the app is closed (shared with Big Healthy and Big Juicy Suite). Needs the Cloud Function in `notify-functions`. |
| `guard.js` | Asks the browser to keep the saved data, and keeps a short log of problems shown in Settings (shared by the Big apps) |
| `feedback.js` | Haptic ticks and button press feedback (shared by all the Big apps) |
| `manifest.webmanifest` | The app's name, colors and icons, used when it's installed |
| `sw.js` | Saves a copy of the app so it opens offline; shows notifications and sends their Snooze buttons to the server |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | The app icon at each size browsers and phones ask for |

**When you update the app:** nothing extra to do. The app always checks for a newer copy first and only falls back to the saved one when you're offline.

## Your data

Everything you enter is saved in your browser's `localStorage` on your device, and none of it is stored in this repository.

Each reminder holds its title, how it repeats, the date a done recurring one comes back, and its time (`at`, `HH:MM` or empty; added in data version 1, 0.16.0, and filled in as empty for older saves). With notifications on, the titles, times and come-back dates are also copied to `users/{uid}/notify/reminders` so the server knows when to send; a snoozed reminder's wake-up time is kept at `users/{uid}/notifySent/reminders`.

Each website address keeps its own separate storage, so your reminders don't follow you to a new address or device by themselves. On iPhone, the home-screen app also keeps separate storage from the same page opened in Safari. Two ways to move them:

- **Backup:** go to **Settings > Share backup** (or **Download backup**) in the old place, then **Import backup file** in the new one.
- **Sync:** sign in under **Settings > Sync across devices** on each device. Your reminders are then also kept in the Big apps' Firebase database under your account, as `users/{uid}/apps/reminders`. Sync is off until you sign in.

## Credits

The fonts are [Fredoka](https://fonts.google.com/specimen/Fredoka) and [Nunito](https://fonts.google.com/specimen/Nunito), which ship with the app (`fonts/`, SIL Open Font License).
