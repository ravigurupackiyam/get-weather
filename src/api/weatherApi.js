const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

async function request(path, params, signal) { //{ q: "Chennai" } or { lat, lon }
    const qs = new URLSearchParams({ ...params, units: "metric", appid: API_KEY });

    // console.log(`${BASE_URL}/${path}?${qs}`);
    // return;
    let res;
    try {
        res = await fetch(`${BASE_URL}/${path}?${qs}`, { signal });
    } catch (err) {
        if (err.name === "AbortError") throw err;
        throw new Error("Network error. Check your connection.");
    }
    console.log(res);

    if (!res.ok) {
        if (res.status === 404) throw new Error("City not found.");
        if (res.status === 401) throw new Error("Invalid or inactive API key.");
        throw new Error("Something went wrong. Try again.");
    }
    return res.json();
}

export const fetchWeather = (params, signal) => request("weather", params, signal);
export const fetchForecast = (params, signal) => request("forecast", params, signal);

export function toDailyForecast(list) {
    const days = {};

    for (const item of list) {
        const date = item.dt_txt.slice(0, 10);
        const hour = Number(item.dt_txt.slice(11, 13));
        const distance = Math.abs(hour - 12);

        if (!days[date] || distance < days[date].distance) {
            days[date] = { distance, item };
        }
    }

    return Object.values(days)
        .map((d) => d.item)
        .slice(0, 5);
}