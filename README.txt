RAIZE Fuel Tracker — Android PWA starter

WHAT'S INCLUDED
- index.html: fuel log app
- manifest.webmanifest: installable app metadata
- sw.js: offline cache/service worker
- icon-192.png and icon-512.png: app icons

IMPORTANT: A Progressive Web App must be served from HTTPS (or localhost) to be installable.
Opening index.html directly from a phone's file manager will let you preview it, but will not enable PWA installation/offline service-worker features.

PUBLISHING (simple route)
1. Create a free static site on a hosting service that supports HTTPS (for example GitHub Pages or Netlify).
2. Upload the contents of this folder, keeping all files together.
3. Open the resulting HTTPS website in Chrome on your Android phone.
4. Use Chrome menu > Install app (or Add to Home screen).
5. Launch RAIZE Fuel Tracker from your home screen.

DATA
- Entries are stored in local browser storage on that device.
- Export CSV regularly using the app's Export CSV button.
- Clearing Chrome/site data can erase records. This first version does not sync between devices.

FUEL ECONOMY
- Calculates km/L at a full-tank entry when there is a previous full-tank entry.
- Includes all fuel added between those two full-tank entries (including partial refills).
- The mock test entry from ChatGPT is not preloaded.

FUEL PRODUCTS
- Shell, Caltex and Petron have station-specific fuel product choices.
- Other stations allow a manually entered fuel product name.


Version 1.3: Added a Distance Between Fill-Ups chart to the dashboard. Each plotted distance is the odometer difference between consecutive fuel entries.


Version 1.4: Added a local personal profile (display name, vehicle details and optional profile photo) and a manual Check for Updates button. Profile information and the resized profile photo are stored in local browser storage on this device only. No login, password, cloud sync or server-side account is used. The update button asks the browser to check the hosted service worker and applies an available update.
