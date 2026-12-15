import { useState, useEffect, useCallback } from "react";

const KEY = "weather:recent";
const MAX = 5;

function read() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useRecentSearches() {
  const [recent, setRecent] = useState(read);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(recent));
    } catch {
      // storage full or blocked: ignore
    }
  }, [recent]);

  const add = (city) => {
    setRecent((prev) =>
      [city, ...prev.filter((c) => c.toLowerCase() !== city.toLowerCase())].slice(0, MAX)
    );
  };

  const clear = () => setRecent([]);

  return { recent, add, clear };
}