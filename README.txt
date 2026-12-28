RAIZE Fuel Tracker v1.4.4

Update improvements:
- The app checks for updates automatically when opened, when it returns to the foreground, when the device comes online, and every six hours while open.
- The update notice and Update Now button remain hidden when no update is available.
- When a newer service worker is downloaded and waiting, an update notice appears. Tap Update Now to activate it and reload the app.
- Service-worker registration uses updateViaCache:none and a versioned script URL to reduce stale worker-script caching.

To publish:
1. Extract this ZIP.
2. Upload and replace all six files in the root of your GitHub Pages repository.
3. Commit directly to main.
4. Reopen the app with an internet connection. It will check for updates automatically.

Keep the files at the repository root. Do not upload the ZIP itself. Fuel records and profile continue using the existing localStorage keys.

Version 1.4.4: Updated top profile header to show a square profile photo, vehicle/model/plate line, and account name in the existing dashboard typography.
