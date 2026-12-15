import { useState } from "react";

export default function SearchForm({ onSearch, onLocate, disabled }) {
    const [city, setCity] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const query = city.trim();
        if (query) onSearch(query);
    };

    return (
        <form onSubmit={handleSubmit} className="search">
            <input
                type="text"
                placeholder="Enter city (e.g. Chennai)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" disabled={disabled}>
                Search
            </button>
            <button
                type="button"
                className="locate"
                onClick={onLocate}
                disabled={disabled}
                title="Use my location"
                aria-label="Use my location"
            >
                📍
            </button>
        </form>
    );
}