import { useState } from "react";
import "./App.css";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const searchWeather = async () => {
    if (city.trim() === "") {
    setError(<p style={{color:"white"}}>
  Please enter a city bro 😭
  <br /><br />
  What bro, it's very wrong 😂
</p>);
    setWeather(null);
    return;
  }
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    if (data.cod === "404") {
    setError("Bro... even Google can't find that city 😂");
    setWeather(null);
    return;
    }

    setError("");
    setWeather(data);
  };

  return (
    <div className="app">
      <h1>Weather App</h1>

      <SearchBar
        city={city}
        setCity={setCity}
        searchWeather={searchWeather}
      />

      {weather ? (
        <WeatherCard data={weather}/>
      ): error ? (
        <p style={{marginTop: "20px", color:"white"}}>{error}</p>
      ): null}
    </div>
    
  );
}

export default App;