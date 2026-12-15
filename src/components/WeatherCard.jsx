export default function WeatherCard({ weather }) {
    const { name, sys, main, wind } = weather;
    const { icon, description } = weather.weather[0];

    return (
        <div className="card">
            <h2>
                {name}, {sys.country}
            </h2>
            <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={description}
            />
            <p className="temp">{Math.round(main.temp)}°C</p>
            <p className="desc">{description}</p>
            <p>
                Feels like {Math.round(main.feels_like)}°C · Humidity {main.humidity}% ·
                Wind {wind.speed} m/s
            </p>
        </div>
    );
}