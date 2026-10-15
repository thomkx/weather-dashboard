import { getWeatherDescription } from "../utils/weather";


interface WeatherCardProps {
  city: string;
  temperature: number;
  windSpeed: number;
  weatherCode: number;
}

function WeatherCard({ 
  city,
  temperature,
  windSpeed,
  weatherCode }: WeatherCardProps)
  {
  return (
    <div className="weather-card">
      <h2>{city}</h2>

    <p className="temperature">
      {temperature} °C
    </p>

    <p className="wind">
      Wind: {windSpeed} km/h
    </p>

    <p>{getWeatherDescription(weatherCode)}</p>

    </div>
  );
}

export default WeatherCard;