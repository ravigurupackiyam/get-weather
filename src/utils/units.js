export const tempSymbol = (units) => (units === "imperial" ? "°F" : "°C");

export const toDisplayTemp = (celsius, units) =>
    Math.round(units === "imperial" ? (celsius * 9) / 5 + 32 : celsius);

export const toDisplayWind = (metersPerSec, units) =>
    units === "imperial"
        ? `${(metersPerSec * 2.23694).toFixed(1)} mph`
        : `${metersPerSec} m/s`;