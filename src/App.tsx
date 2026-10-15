import { useState } from "react";
import "./App.css";
import WeatherCard from "./components/WeatherCard";

interface Location {
  name: string;
  latitude: number;
  longitude: number;
}

interface GeocodingResponse {
  results?: Location[];
}

interface WeatherResponse {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
}


function App() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [temperature, setTemperature] = useState<number | null>(null);
  const [windSpeed, setWindSpeed] = useState<number | null>(null);
  const [error, setError] = useState(""); 
  const [isLoading, setIsLoading] = useState(false);
  const [weatherCode, setWeatherCode] = useState<number | null>(null);

  async function handleSearch() {
    setError("");

    if (!city.trim()) {
      setError("Please enter a city.");
      return;
    }

    setSearchedCity("");
    setTemperature(null);
    setWindSpeed(null);
    setWeatherCode(null);
    setIsLoading(true);

    try {

    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    if (!response.ok){
      throw new Error("Geocoding request failed");
    }

    const data: GeocodingResponse = await response.json();

    if (!data.results) {
      setError("City not found. Please try again");
      return;
    }

    const location = data.results[0];
    setSearchedCity(location.name);


    const weatherResponse = await fetch(
       `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,wind_speed_10m,weather_code`
    );

    if (!weatherResponse.ok){
      throw new Error("Weather request failed");
    }

    const weatherData: WeatherResponse = await weatherResponse.json();

    setTemperature(weatherData.current.temperature_2m);
    setWindSpeed(weatherData.current.wind_speed_10m);
    setWeatherCode(weatherData.current.weather_code);


    } catch {
    setError("Something went wrong. Please try again");
    }
    finally {
      setIsLoading(false);
    }
    }

  

  return (
    <main className="weather-app">
      <h1>Weather Dashboard</h1>
      <p>Weather data at a glance</p>

      <div className="search-container">
       <input
        type="text"
        placeholder="Enter a city..."
        value={city}
        onChange={(event) => setCity(event.target.value)}
        />

        <button onClick={handleSearch} disabled={isLoading}>
          {isLoading ? "Loading...." : "Search"}
          </button>
          </div>
        
      {searchedCity &&
        temperature !== null &&
        windSpeed !== null &&
        weatherCode !== null &&  (
          <WeatherCard 
            city={searchedCity} 
            temperature={temperature}
            windSpeed={windSpeed}
            weatherCode={weatherCode}/>
        )}

        {error && <p>{error}</p>}

    </main>
  );
}

export default App;