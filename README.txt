Fuel Tracker v1.5.5

Deployment
- Extract the ZIP and upload/replace all application files and image assets in the root of your GitHub Pages repository.
- Commit the files to your main branch. No GitHub publishing is performed by this package.
- Open the deployed app while online. The v1.5.5 service worker will install the new cache and remove the older Fuel Tracker cache.
- If the old version remains visible, close the installed PWA completely and reopen it while connected to the internet. The app also checks for updates automatically.

Changes in v1.5.5
- Added a dark automotive racing-inspired dashboard, cards, account panel, settings, and navigation styling.
- Replaced the app icons with the supplied Toyota Raize fuel-gauge artwork (192×192 and 512×512 PNG).
- Changed fixed bottom navigation to exactly Home, Map, and Account. Account opens the existing navigation drawer for profile and settings.
- Removed the Shell Asia Card QR interface and its associated QR display/upload controls.
- Updated app and service-worker cache version references to 1.5.5.
- Preserved existing fuel records, profile, theme, and backup localStorage keys and data structures.

Data compatibility
The app continues using these existing localStorage keys:
- raizeFuelEntriesV1
- raizeFuelProfileV1
- raizeFuelThemeV1
- raizeFuelBackupSettingsV1

The QR feature's former localStorage value, fuelTrackerShellAsiaQrV1, is not read or deleted by this update. Existing unrelated fuel data is not cleared, reset, renamed, or migrated.

Notes
- CSV backups remain available in Settings.
- Browser security requires the app to be open and the user to approve/trigger file downloads for scheduled backups.

Visual correction package (v1.5.5)
- Reworked dashboard cards with instrument-cluster-inspired dial details, racing accents, carbon-fiber texture and a clearer graph grid.
- Updated icon assets use versioned filenames so browsers do not reuse the old icon by filename.
- Manifest, HTML icon links and service-worker precache now reference icon-192-v154.png and icon-512-v154.png.
- Service-worker cache key changed to vehicle-fuel-tracker-v1.5.5-r2 to force updated assets.
- Existing fuel/profile localStorage keys and record structure are unchanged.

Android PWA icon refresh:
1. Deploy all files from this ZIP to the repository root.
2. Open the deployed site in Chrome and refresh after the deployment completes.
3. If the already-installed home-screen shortcut still shows the old icon, remove that shortcut and install the PWA again from Chrome. Android may retain an installed PWA icon independently of the website cache.

Visual / modal correction revision v1.5.5-r3
- Re-cropped the supplied Toyota Raize gauge artwork to the full square metallic icon, removing the white outer canvas. Both legacy and versioned PNG icon names are updated.
- Manifest icons declare any + maskable; service worker cache revision is r3.
- Removed overlapping decorative pseudo-gauges from odometer and expense cards; refined the hero gauge and card styling to better match the supplied instrument-cluster reference.
- Fuel-entry overlay now renders above the fixed navigation. The sheet has a bounded scroll area and safe-area bottom padding so Save entry can be reached on small Android screens.
- Existing localStorage keys and data structures remain unchanged.


Dashboard background update (v1.5.5-r4)
- Added dashboard-background.webp using the supplied portrait carbon-fibre/racing background for the main dashboard.
- Added fuel-economy-gauge-background.webp using the supplied wide instrument-cluster artwork behind the Latest Fuel Economy panel.
- Updated dashboard header presentation to show FUEL TRACKER / TOYOTA RAIZE and the v1.5.5 label, with the existing profile-photo editor retained.
- Updated the service-worker cache to vehicle-fuel-tracker-v1.5.5-r4 and precached both new background assets.
- No localStorage keys, saved fuel records, profile data, or backup data are cleared, renamed, or migrated.

Deployment note: upload every file in the ZIP, including both .webp background assets, to the same repository root as index.html.

BETA profile identity update
- The dashboard now shows a framed profile photo with a metallic surround and a green edit-photo control.
- The profile identity panel displays the saved display name, vehicle brand/model, and plate number. Missing details use clear placeholders.
- Tap the profile panel to open Account and edit the profile; the pencil control changes only the photo.
- The header and footer now identify this as a BETA test build rather than showing a public-facing version number.
- Internal cache/build identifiers are advanced to refresh installed copies; the visible app branding remains BETA.
- Existing raizeFuelProfileV1 and raizeFuelEntriesV1 localStorage data and fuel-economy calculations remain unchanged.

Deployment
- Extract the ZIP and replace all files in the deployed app root, including sw.js and the image assets.
- Open the app online once so the BETA service worker can install. If an installed copy still shows the old layout, fully close and reopen it while online.
