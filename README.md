# Weather App

A simple weather forecasting web application built with **Next.js**, **React**, and **Tailwind CSS**.

## Features
- Search weather by city name
- Displays temperature, weather condition, humidity, and wind speed
- Weather icon from OpenWeatherMap
- Clean and responsive UI
- Error handling for invalid cities

## Tech Stack
- **Next.js** (App Router)
- **React** (Client & Server Components)
- **Tailwind CSS**
- **OpenWeatherMap API**

## Getting Started

1. Clone the repo:
   ```bash
   git clone https://github.com/deepakvishwakarma24/weather-app.git
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root:
   ```
   NEXT_PUBLIC_WEATHER_API_KEY=your_api_key_here
   ```
   Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
```
app/
├── page.jsx                  # Home page (Server Component)
├── layout.jsx                # Root layout
├── globals.css               # Tailwind CSS imports
└── components/
    ├── SearchBar.jsx          # Search UI & API fetch (Client Component)
    └── WeatherCard.jsx        # Weather display (UI Component)
```

## API Used
- [OpenWeatherMap Current Weather API](https://openweathermap.org/current)
