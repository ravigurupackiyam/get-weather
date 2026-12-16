export default function UnitsToggle({ units, onChange }) {
    return (
        <div className="units" role="group" aria-label="Units">
            {["metric", "imperial"].map((u) => (
                <button
                    key={u}
                    className={u === units ? "active" : ""}
                    aria-pressed={u === units}
                    onClick={() => onChange(u)}
                >
                    {u === "metric" ? "°C" : "°F"}
                </button>
            ))}
        </div>
    );
}