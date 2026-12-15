import { useState, useCallback, useRef, useEffect } from "react";
import { fetchWeather, fetchForecast, toDailyForecast } from "../api/weatherApi";

export function useWeather() {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const controllerRef = useRef(null);

    const load = async (params) => {
        controllerRef.current?.abort();
        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setError("");
        setWeather(null);
        setForecast([]);

        try {
            const [current, forecastData] = await Promise.all([
                fetchWeather(params, controller.signal),
                fetchForecast(params, controller.signal),
            ]);
            setWeather(current);
            setForecast(toDailyForecast(forecastData.list));
            return current;
        } catch (err) {
            if (err.name !== "AbortError") setError(err.message);
            return null;
        } finally {
            if (controllerRef.current === controller) setLoading(false);
        }
    };

    const searchByCity = useCallback((city) => load({ q: city }), [load]);

    const searchByCoords = useCallback(
        (lat, lon) => load({ lat, lon }),
        [load]
    );

    useEffect(() => () => controllerRef.current?.abort(), []);

    return { weather, forecast, loading, error, searchByCity, searchByCoords };
}