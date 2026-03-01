# ⛅ SkyPulse Weather

A premium, production-grade weather app built with **React + shadcn/ui + Tailwind CSS + Express**.

## ✨ Features

| Feature               | Description                                                                                           |
| --------------------- | ----------------------------------------------------------------------------------------------------- |
| **🌡️ Live Weather**   | Current conditions with animated SVG icons                                                            |
| **📊 10-Stat Grid**   | Wind, rain, humidity, pressure, sunrise/sunset, UV, wind direction, visibility, dew point, moon phase |
| **🌧️ Precip Chart**   | 12-hour precipitation probability bars                                                                |
| **⚠️ Weather Alerts** | Severe weather warnings when available                                                                |
| **💬 AI Summary**     | Auto-generated natural language weather description                                                   |
| **⏱️ 48h Timeline**   | Horizontal scrolling hourly forecast                                                                  |
| **📅 7-Day Forecast** | Daily high/low, rain %, wind speed                                                                    |
| **⭐ Favorites**      | Save up to 6 cities with parallel data fetching                                                       |
| **🔍 Autocomplete**   | Location search with OpenStreetMap Nominatim                                                          |
| **⌨️ Shortcuts**      | `/` search, `R` refresh, `U` toggle units                                                             |
| **🌙 Dark UI**        | Glassmorphism with mesh gradient background                                                           |
| **📱 Responsive**     | Mobile-first layout with scroll snapping                                                              |

## 🛠️ Tech Stack

| Layer        | Technology                                              |
| ------------ | ------------------------------------------------------- |
| Frontend     | React 19, Tailwind CSS v4, shadcn/ui, Lucide icons      |
| Backend      | Express 5, helmet, cors, compression, pino              |
| API          | Visual Crossing Weather (via server proxy)              |
| Build        | Vite 6 (HMR, tree-shaking, ES modules)                  |
| Architecture | Adapter pattern, TTL cache, rate limiting, cluster mode |

## 🚀 Quick Start
https://roadmap.sh/projects/weather-app
### Prerequisites

- Node.js 18+
- [Visual Crossing API key](https://www.visualcrossing.com/) (free tier)

### Setup

```bash
git clone https://github.com/YOUR_USERNAME/skypulse-weather.git
cd skypulse-weather
npm install
```

Create a `.env` file:

```env
VISUAL_CROSSING_API_KEY=your_api_key_here
```

### Development

```bash
npm run dev
```

Open **http://localhost:5173**

### Production

```bash
npm run build
npm start
```

Cluster mode (multi-core):

```bash
npm run prod
```

## 📁 Project Structure

```
├── src/                    # React client (Vite)
│   ├── components/
│   │   ├── ui/             # shadcn/ui primitives (Card, Button, Input, Badge)
│   │   ├── SearchBar.jsx   # Autocomplete with keyboard nav
│   │   ├── CurrentWeather.jsx
│   │   ├── StatsGrid.jsx   # 10 stat cards
│   │   ├── PrecipChart.jsx # 12h precipitation bars
│   │   ├── HourlyTimeline.jsx
│   │   ├── DailyForecast.jsx
│   │   └── WeatherPanels.jsx # Alerts, Summary, Favorites
│   ├── hooks/              # useWeather, useFavorites
│   ├── utils/              # API client, weather helpers
│   └── App.jsx             # Main shell
├── server/                 # Express API
│   ├── routes/             # /api/weather, /api/geocode
│   ├── middleware/          # helmet, rate-limit, pino logger
│   └── adapters/           # Weather provider abstraction
├── vite.config.js
└── cluster.js              # Multi-core production entry
```

## 📜 License

MIT
