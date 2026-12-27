# WorldAtlas 🌍

Explore 250 countries and territories: search, sort, filter and open a detailed page for each one.

**Live demo:** https://world-atlas-murex.vercel.app/ · Built by [Prerana Gupta](https://portfoliodec2026.vercel.app/)

## Features
- Browse every country with its flag, population, region and capital
- Search by country name or capital
- Filter by region; sort by name, population or area
- Filters stay in the URL, so Back and shared links keep them
- Detail page: native names, area, population density, languages, currencies, calling code, time zones, driving side, UN membership, a short summary, and Google Maps and Wikipedia links
- Clickable border countries to hop between neighbours
- Friendly loading, error, empty and 404 states
- Contact form that opens your email app with the message ready to send
- Mobile friendly, with an accessible menu

## Tech
React 19 · React Router 7 · Vite · CSS3 · REST Countries API v5 · Vercel serverless function

## How the data works
REST Countries v5 needs an API key, which must not be exposed in the browser.
`api/countries.js` is a Vercel function that calls the API with the key from the
`REST_COUNTRIES_KEY` environment variable, keeps only the fields the app uses,
and caches the result on Vercel's CDN for a day. The app loads it once per visit.

## Run locally
```bash
npm install
cp .env.example .env.local   # then paste your key from restcountries.com
npm run dev
```

## Deploy on Vercel
1. Import this repository on Vercel (framework preset: Vite).
2. In **Settings → Environment Variables**, add `REST_COUNTRIES_KEY` with your key.
3. Deploy. Later pushes to `main` deploy automatically.

Country data: [REST Countries](https://restcountries.com).
