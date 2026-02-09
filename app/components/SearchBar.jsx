// This is a CLIENT COMPONENT.
// Use "use client" at the top.
// Build a weather search UI for a college-level project.
//
// Requirements:
// - Use useState for city, weather data, loading, and error
// - Use native fetch() with GET request
// - Use async/await
// - Fetch data from OpenWeatherMap Current Weather API
//   URL format:
//   https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}
//
// UI:
// - Input box for city name
// - Button "Get Weather"
// - Show loading text while fetching
// - Show error message if city is invalid
// - If data is fetched successfully, pass it to WeatherCard component
//
// Keep code simple. No backend. No API routes.

"use client";

import { useState } from "react";
import WeatherCard from "./WeatherCard";

export default function SearchBar() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.NEXT_PUBLIC_WEATHER_API_KEY}`,
      );

      if (!response.ok) {
        throw new Error("City not found. Please try again.");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="flex flex-col items-center gap-6 p-8 w-full max-w-md">
      <h1 className="text-3xl font-bold text-blue-900">🌤 Weather App</h1>

      <div className="flex w-full gap-2">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 px-4 py-2 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
        />
        <button
          onClick={fetchWeather}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors cursor-pointer"
        >
          Get Weather
        </button>
      </div>

      {loading && <p className="text-blue-700 font-medium">Loading...</p>}
      {error && <p className="text-red-600 font-medium">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}
