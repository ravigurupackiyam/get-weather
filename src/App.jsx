import { useState } from "react";
import { useWeather } from "./hooks/useWeather";
import { useRecentSearches } from "./hooks/useRecentSearches";
import SearchForm from "./components/SearchForm";
import RecentSearches from "./components/RecentSearches";
import Status from "./components/Status";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import "./App.css";

function App() {
  const { weather, forecast, loading, error, searchByCity, searchByCoords } = useWeather();
  const { recent, add, clear } = useRecentSearches();
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");

  const handleSearch = async (city) => {
    setGeoError("");
    const data = await searchByCity(city);
    if (data) add(data.name);
  };
  const handleLocate = () => { };
  const busy = loading || locating;

  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchForm onSearch={handleSearch} onLocate={handleLocate} disabled={busy} />
      <RecentSearches
        recent={recent}
        onSelect={handleSearch}
        onClear={clear}
        disabled={busy}
      />
      <Status loading={busy} error={error || geoError} />
      {weather && <WeatherCard weather={weather} />}
      <ForecastList forecast={forecast} />
    </div>
  )
}

export default App
