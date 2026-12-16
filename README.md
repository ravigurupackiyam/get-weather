# Weather App

A React weather app built with Vite and the OpenWeather API. It shows current conditions and a 5-day forecast, handles loading and error states, and keeps the API key on the server through a small serverless proxy.

**Live demo:** get-weather-delta.vercel.app

## Features

- Search by city name
- Current weather: temperature, feels-like, humidity, wind, icon
- 5-day forecast
- "Use my location" via the browser Geolocation API
- Recent searches saved in localStorage
- °C / °F toggle (converted client-side, no refetch, choice remembered)
- Skeleton loader and accessible error messages
- Stale requests are cancelled with `AbortController`, so a slow response can't overwrite a newer one

## Tech stack

- React 18 + Vite
- Custom hooks (`useWeather`, `useRecentSearches`)
- OpenWeather Current Weather and 5-day Forecast APIs
- Vercel serverless function as an API proxy

## Project structure

```
api/
└── weather.js              # serverless proxy (holds the API key)
src/
├── api/weatherApi.js       # fetch helpers + forecast reducer
├── hooks/
│   ├── useWeather.js
│   └── useRecentSearches.js
├── components/
│   ├── SearchForm.jsx
│   ├── RecentSearches.jsx
│   ├── UnitsToggle.jsx
│   ├── Skeleton.jsx
│   ├── Status.jsx
│   ├── WeatherCard.jsx
│   └── ForecastList.jsx
├── utils/units.js
└── App.jsx
```

## Getting started

### Prerequisites

- Node.js 18+
- A free [OpenWeather API key](https://openweathermap.org/api) (new keys can take up to a couple of hours to activate)

### Setup

```bash
git clone https://github.com/ravigurupackiyam/get-weather.git
cd weather-app
npm install
```

Create a `.env` file in the project root:

```
OPENWEATHER_KEY=your_key_here
```

### Run locally

The Vite dev server doesn't run the `api/` folder, so use the Vercel CLI:

```bash
npm i -g vercel
vercel dev
```

## How the API key stays private

The browser calls `/api/weather?endpoint=weather&q=Chennai`. The serverless function adds the `appid` on the server, forwards the request to OpenWeather, and caches successful responses at the CDN for 5 minutes. The key is never bundled into the frontend code.

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Import it in Vercel (the Vite preset is detected automatically).
3. Add the environment variable `OPENWEATHER_KEY`.
4. Deploy.

## Credits

Weather data by [OpenWeather](https://openweathermap.org/).

## License

MIT