# Resume-ready writeup (Weather Desktop)

## One-line description

Built a Windows desktop weather application that shows current conditions, humidity, air quality (US AQI + pollutants), and a 7‑day forecast with fast city search and geolocation support.

## Resume bullets (pick 2–3)

- Shipped a Windows desktop weather app in Electron + React, delivering real‑time conditions, humidity, wind/pressure, and a 7‑day forecast in a responsive UI.
- Integrated Open‑Meteo geocoding, weather, and air‑quality endpoints (no API key) and designed a typed data layer with graceful fallbacks when AQI data is unavailable.
- Implemented location-based weather via the browser Geolocation API, with clear permission/error handling and a quick “Use my location” flow.
- Packaged the app as a portable Windows `.exe` using electron-builder and configured Vite assets for `file://` production loading.

## What to say in interviews

- Why Electron: wanted an installable desktop app experience (window, menu, native feel) without maintaining separate Windows UI frameworks.
- Reliability: kept the app resilient when network/API calls fail; UI shows meaningful states (idle/loading/error).
- Packaging detail: `base: './'` in Vite to ensure assets load correctly from `file://` in production builds.

## Metrics you can add (optional)

- “<1s typical load time on broadband” (measure locally before claiming)
- “~90MB portable build” (confirm from the output exe size)

