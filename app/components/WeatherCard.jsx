// UI-only component.
// Receives weather data as props.
// Display the following:
// - City name
// - Temperature in °C
// - Weather condition
// - Weather icon from OpenWeatherMap
// - Humidity
// - Wind speed
//
// No fetch logic here.
// No state here.
// Keep UI simple using Tailwind CSS.

export default function WeatherCard({ data }) {
  const { name, main, weather, wind } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full text-center">
      <h2 className="text-2xl font-bold text-blue-900">{name}</h2>

      <img
        src={iconUrl}
        alt={weather[0].description}
        className="mx-auto w-20 h-20"
      />

      <p className="text-4xl font-semibold text-gray-800">
        {Math.round(main.temp)}°C
      </p>

      <p className="text-lg text-gray-600 capitalize mt-1">
        {weather[0].description}
      </p>

      <div className="flex justify-around mt-4 text-gray-700">
        <div>
          <p className="text-sm">Humidity</p>
          <p className="font-semibold">{main.humidity}%</p>
        </div>
        <div>
          <p className="text-sm">Wind Speed</p>
          <p className="font-semibold">{wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
}
