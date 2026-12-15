import { useState } from "react";

export default function SearchForm({ onSearch, disabled }) {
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
        </form>
    );
}