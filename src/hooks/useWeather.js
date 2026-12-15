import { useState, useCallback } from "react";
import { fetchWeatherByCity } from "../api/weatherApi";

export function useWeather() {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const search = async (city) => {
        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const data = await fetchWeatherByCity(city);
            setWeather(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }
    return { weather, loading, error, search };
}