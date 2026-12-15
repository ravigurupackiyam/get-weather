const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeatherByCity(city) {
    let res;
    try {
        res = await fetch(
            `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
    } catch {
        throw new Error("Network error. Check your connection.");
    }

    if (!res.ok) {
        if (res.status === 404) throw new Error("City not found.");
        if (res.status === 401) throw new Error("Invalid or inactive API key.");
        throw new Error("Something went wrong. Try again.");
    }

    return res.json();
}