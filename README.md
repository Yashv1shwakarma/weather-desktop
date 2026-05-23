# Weather Desktop (Electron + React)

A lightweight Windows desktop weather app with **current conditions**, **humidity**, **wind/pressure**, **US AQI**, and a **7‑day forecast**.

Built with Electron + Vite + React, using the Open‑Meteo APIs (no API key required).

## Features

- City search with suggestions (geocoding)
- “Use my location” (Windows location permission)
- Current weather: temperature, feels-like, humidity, precipitation, pressure, wind
- Air quality: US AQI + PM2.5/PM10/O₃/NO₂/SO₂/CO
- 7‑day forecast: max/min temp, UV max, precipitation sum

## Tech stack

- Electron (desktop shell)
- React + TypeScript (UI)
- Vite (bundling)
- electron-builder (packaging)
- Open‑Meteo (data source)

## Getting started (dev)

```bash
cd weather-desktop
npm install
npm run dev
```

If the Electron window doesn’t open, run these in separate terminals:

```bash
npm run dev:renderer
npm run dev:electron:build
npm run dev:electron
```

## Build a portable `.exe` (Windows)

```bash
npm run dist:win
```

The portable executable is created in a timestamped folder like:

`release-YYYY-MM-DDTHH-MM-SS-sssZ/Weather Desktop 0.0.0.exe`

## Troubleshooting

- Blank window in the packaged build:
  - This project uses `base: './'` in `vite.config.ts` so assets work under `file://`.
  - In the app, open `View → Toggle Developer Tools` and check Console errors.
- Location button doesn’t work:
  - Windows Settings → Privacy & security → Location → enable Location services.

## Project structure

- `electron/main.ts` — Electron main process window + production file loading
- `electron/preload.ts` — safe bridge for renderer (no Node integration in UI)
- `src/lib/openMeteo.ts` — Open‑Meteo geocoding/weather/AQI requests
- `src/App.tsx` — UI (search, “now”, AQI, forecast)

## Roadmap ideas

- Unit toggle (°C/°F), wind units, pressure units
- Saved locations + quick switcher
- Hourly chart (temperature/precip/wind)
- Background refresh + tray icon

## Credits

Weather and air-quality data: Open‑Meteo.

