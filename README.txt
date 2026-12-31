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

BETA r3 update (build 1.5.7-beta)
- Removed the FUEL TRACKER / TOYOTA RAIZE title above the profile card; BETA badge kept.
- New main background: main-background.webp (replaces dashboard-background.webp).
- Replaced the Average Economy and Total Fuel Expenses cards with quick actions, a monthly fuel economy chart, and Average Economy / Total Fuel / Total Spent / Total Entries cards. The range selector controls the chart and cards.
- Average economy is now total distance / total liters over full-tank intervals (previously a mean of per-refill values).
- Added a Statistics page. The Distance graph range selector moved to its heading.
- Service-worker cache: vehicle-fuel-tracker-beta-r3.
- localStorage keys and record structure are unchanged (the "raize" key names are kept so existing data is not lost).
- You may delete the old dashboard-background.webp from the repository.

BETA r4 update (build 1.6.0-beta)
- Generic fuel-gauge app icon (icon-192-v160.png, icon-512-v160.png).
- Multiple vehicles: switcher on Home, add/edit/remove in Account. Existing records belong to the first vehicle. A vehicle with records cannot be removed.
- Currency setting (symbol only, no conversion). Any station name and fuel product can be typed.
- CSV export now includes all vehicles and currency. New Settings > Import / Restore from CSV merges records and skips duplicates; older exports are accepted.
- CSV does not include the display name, profile photo, theme or vehicles with no records.
- Light mode fixed. Default theme for users with no saved choice is now Dark.
- Editing an entry now shows its date in local time.
- New localStorage keys: fuelVehiclesV1, fuelCurrencyV1. Existing keys are unchanged.
- You may delete icon-192.png, icon-512.png, icon-192-v154.png and icon-512-v154.png from the repository.

BETA r5 update (build 1.6.1-beta)
- Removed the Distance Between Fill-Ups graph. Fuel history is unchanged.
- Vehicle picker moved into the profile card; "Add another vehicle" moved to Account.
- Settings buttons no longer float over the settings list.
- Service-worker cache: vehicle-fuel-tracker-beta-r5. No data changes.

BETA r6 update (build 1.6.2-beta)
- Each vehicle has its own picture. The existing picture stays with the first vehicle. Pictures are not in the CSV backup.
- New line icons on the fuel economy gauge and bottom bar.
- Service-worker cache: vehicle-fuel-tracker-beta-r6. Existing storage keys unchanged.

BETA r7 update (build 1.7.0-beta)
- Bottom bar: Home, Stations, Add Fuel, Logbook, Account.
- Logbook: Service (reminders by date or km), Documents (expiry reminders), Expenses. Per vehicle. Reminders show on Home only when the app is open; no notifications.
- Shortcut row: Add Expense replaces Add Fuel. The Add Fuel button on the gauge is removed.
- CSV backup and import now include logbook records.
- Settings, Account, Statistics and the side menu restyled.
- New localStorage key: fuelLogbookV1. Existing keys unchanged.
- Service-worker cache: vehicle-fuel-tracker-beta-r7.

BETA r8 update (build 1.7.1-beta)
- Gas station, fuel product, service, document and expense category are dropdowns, with "Other (type it)".
- Profile card is display only; name, vehicle and picture are edited in Account.
- New About page in the menu with the version number.
- Service-worker cache: vehicle-fuel-tracker-beta-r8. No data changes.

BETA r9 update (build 1.8.0-beta)
- Shell, Petron and Caltex show only their own fuel products (added Shell V-Power Racing and Petron XCS). Generic grades removed; other stations use "Other (type it)".
- Documents accept attached images, PDF and Word files (IndexedDB "fuelFiles", 5 files per record, 10 MB each).
- Attached files are NOT included in the CSV backup.
- Service-worker cache: vehicle-fuel-tracker-beta-r9.

BETA r10 update (build 1.9.0-beta)
- Logbook: period filter on Expenses (last 3/6/12 months, year, all time; default last 12 months), with a grand total.
- Logbook: Trips tab (manual entry, odometer based; fuel cost is an estimate and is not added to expenses). No GPS.
- CSV backup and import include trips.
- Service-worker cache: vehicle-fuel-tracker-beta-r10.

BETA r11 update (build 1.10.0-beta)
- Trips: GPS recording (route, distance, duration, current/average/max speed). Works only while the app is on screen.
- Route map on OpenStreetMap (leaflet.js, leaflet.css, BSD-2 licence in leaflet-LICENSE.txt). To use Google Maps, set GOOGLE_MAPS_KEY in index.html (restrict the key to your site's address).
- Routes are stored on the device only; the CSV keeps trip totals but not the route line.
- Service worker no longer intercepts third-party requests. Cache: vehicle-fuel-tracker-beta-r11.

BETA r12 update (build 1.11.0-beta)
- Stopping a GPS recording saves the trip immediately; add purpose and places later with Edit.
- KML export of a route: automatic download on stop (can be unticked) and "Download KML" on each GPS trip.
- Service-worker cache: vehicle-fuel-tracker-beta-r12.


BETA r14 update (build 1.13.0-beta)
- Fuel Economy graph: one point per full-tank fill-up (was one per month).
- Version number shown beside BETA on the dashboard.
- Bottom "Account" button and Account page are now "My Garage", with a card for each vehicle.
- Menu button moved to the top right of the dashboard.
- Service-worker cache: vehicle-fuel-tracker-beta-r14.

BETA r15 update (build 1.14.0-beta)
- "My Garage" (bottom bar) opens a page with four cards: Home, Accounts, Settings, About.
- Side menu and dashboard header are back to the previous layout.
- Service-worker cache: vehicle-fuel-tracker-beta-r15.

BETA r16 update (build 1.15.0-beta)
- My Garage shows due reminders, documents and service history for the selected vehicle.
- Side menu removed; use My Garage and the bottom bar.
- Service-worker cache: vehicle-fuel-tracker-beta-r16.

BETA r17 update (build 1.16.0-beta)
- My Garage: "Emergency & vehicle info" card (per vehicle, in the CSV backup) replaces the Home card.
- Phone Back button closes the open form or page.
- Odometer warning; "missed a fill-up" option leaves that km/L out.
- Economy note compares with your average. Removed duplicate export button, Units row and Settings footer; Install app moved to About.
- Service-worker cache: vehicle-fuel-tracker-beta-r17.

BETA r18 update (build 1.17.0-beta)
- Dashboard: "Export CSV" shortcut replaced with "Record Trip" (opens Logbook > Trips). CSV export stays in Settings.
- Service-worker cache: vehicle-fuel-tracker-beta-r18.
