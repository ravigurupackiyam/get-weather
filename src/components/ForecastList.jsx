import { toDisplayTemp } from "../utils/units";

export default function ForecastList({ forecast, units }) {
  if (!forecast.length) return null;

  return (
    <div className="forecast">
      {forecast.map((item) => {
        const { icon, description } = item.weather[0];
        const day = new Date(item.dt * 1000).toLocaleDateString(undefined, {
          weekday: "short",
        });

        return (
          <div key={item.dt} className="forecast-day">
            <p>{day}</p>
            <img
              src={`https://openweathermap.org/img/wn/${icon}.png`}
              alt={description}
            />
            <p>{toDisplayTemp(item.main.temp, units)}°</p>
          </div>
        );
      })}
    </div>
  );
}