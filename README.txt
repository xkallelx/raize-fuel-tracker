Fuel Tracker v1.5.1

Upload/replace the six files in the root of your GitHub Pages repository and commit to main.

New in v1.5.1:
- Moved the hamburger menu to the right side of the profile header.
- Account and Settings now open as full-screen pages that slide in from the left, instead of centered modal windows.
- Added a menu button to each page header, matching the supplied Settings screen reference.
- Settings uses a compact list layout and retains theme, scheduled CSV backup, manual backup, CSV export, and install controls.
- Account editing is now an in-page form for display name, vehicle brand/model, plate number, and profile picture.
- Existing localStorage keys are retained to preserve fuel records, profile, theme, and backup preferences.

Scheduled backup limitation: browser security prevents a website/PWA from silently saving files in the background. When a scheduled backup is due, the app displays a Download Backup prompt when the app is open.
