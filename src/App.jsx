import { useState, useEffect } from "react";
import { useWeather } from "./hooks/useWeather";
import { useRecentSearches } from "./hooks/useRecentSearches";
import SearchForm from "./components/SearchForm";
import RecentSearches from "./components/RecentSearches";
import Status from "./components/Status";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import UnitsToggle from "./components/UnitsToggle";
import Skeleton from "./components/Skeleton";
import "./App.css";

const UNITS_KEY = "weather:units";

function readUnits() {
  try {
    return localStorage.getItem(UNITS_KEY) === "imperial" ? "imperial" : "metric";
  } catch {
    return "metric";
  }
}

function App() {
  const { weather, forecast, loading, error, searchByCity, searchByCoords } = useWeather();
  const { recent, add, clear } = useRecentSearches();
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");
  const [units, setUnits] = useState(readUnits);

  useEffect(() => {
    localStorage.setItem(UNITS_KEY, units);
  }, [units]);

  const handleSearch = async (city) => {
    setGeoError("");
    const data = await searchByCity(city);
    if (data) add(data.name);
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation isn't supported by this browser.");
      return;
    }
    setGeoError("");
    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        // console.log(coords);
        setLocating(false);
        const data = await searchByCoords(coords.latitude, coords.longitude);
        if (data) add(data.name);
      },
      (err) => {
        setLocating(false);
        setGeoError(
          err.code === err.PERMISSION_DENIED
            ? "Location permission denied."
            : "Couldn't get your location."
        );
      },
      { timeout: 10000 }
    );
  };

  const busy = loading || locating;

  return (
    <div className="app">
      <h1>Weather App</h1>
      <UnitsToggle units={units} onChange={setUnits} />
      <SearchForm onSearch={handleSearch} onLocate={handleLocate} disabled={busy} />
      <RecentSearches
        recent={recent}
        onSelect={handleSearch}
        onClear={clear}
        disabled={busy}
      />
      <Status error={error || geoError} />
      {busy && <Skeleton />}
      {weather && <WeatherCard weather={weather} />}
      <ForecastList forecast={forecast} units={units} />
    </div>
  )
}

export default App
