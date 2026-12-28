Fuel Tracker v1.4.9

Upload/replace the six files in the root of your GitHub Pages repository and commit to main.

New in v1.4.9:
- Distance graph heading now displays the selected period label: This Month, This Year, or All Time.
- Removed the Data & backup section from the main dashboard. CSV export and app installation are available in Settings.
- Generic app branding, manifest name, description, and app icon; it can be used with any vehicle.
- Existing localStorage keys are intentionally retained so existing fuel records, profile, theme, and backup settings are preserved.

Scheduled backup limitation: browser security prevents a website/PWA from silently saving files in the background. When a scheduled backup is due, the app displays a Download Backup prompt when the app is open. The app must be opened periodically for the schedule to be checked.
