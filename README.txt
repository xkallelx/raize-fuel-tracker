RAIZE Fuel Tracker v1.4.7

Upload/replace the six files in the root of your GitHub Pages repository and commit to main.

New in v1.4.7:
- Settings gear beside the profile: edit profile, appearance, and CSV backup schedule.
- Expense-period selector now controls both total fuel expenses and the distance graph (This Month / This Year / All Time).
- Add Fill-Up is a filled button inside Latest Fuel Economy; removed the separate km/L pill.
- Daily/weekly/monthly scheduled backup reminders, plus manual CSV backup.

Backup limitation: browser security prevents a website/PWA from silently saving files in the background. When a scheduled backup is due, the app displays a Download Backup prompt on the next app opening. The app must be opened periodically for the schedule to be checked.
Existing fuel records/profile remain in the same localStorage keys.
