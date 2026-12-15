import "./App.css";
import { useWeather } from "./hooks/useWeather";
import SearchForm from "./components/SearchForm";
import Status from "./components/Status";
import WeatherCard from "./components/WeatherCard";

function App() {
  const { weather, loading, error, search } = useWeather();
  return (
    <div className="app">
      <h1>Weather App</h1>
      <SearchForm onSearch={search} disabled={loading} />
      <Status loading={loading} error={error} />
      {weather && <WeatherCard weather={weather} />}
    </div>
  )
}

export default App
