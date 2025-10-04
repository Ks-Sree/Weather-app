import React, { useState } from "react";

const API_KEY = "03e1a5c30751fb347bda9957c0e6f903";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDay, setIsDay] = useState(true);

  // Fetch weather data
  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found!");
      }

      const data = await response.json();
      setWeather(data);

      //  Day or Night check
      const currentTime = Math.floor(Date.now() / 1000); // UTC in seconds
      const { sunrise, sunset } = data.sys;
      setIsDay(currentTime >= sunrise && currentTime < sunset);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  // Handle search form submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
    }
  };

  // Choose background gradient
  const backgroundStyle = isDay
    ? "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)"
    : "linear-gradient(135deg, #141E30 0%, #243B55 100%)";

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        background: backgroundStyle,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
        transition: "background 1s ease-in-out",
      }}
    >
      <div
        style={{
          backgroundColor: isDay ? "rgba(255,255,255,0.9)" : "rgba(30,30,30,0.9)",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          width: "90%",
          maxWidth: "420px",
          padding: "30px 25px",
          textAlign: "center",
          color: isDay ? "#333" : "#eee",
          transition: "all 0.5s ease-in-out",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>
          {isDay ? "" : ""} Weather App
        </h1>
        <p style={{ marginBottom: "25px", fontSize: "14px" }}>
          Get to know the weather before you step outside {isDay ? "" : ""}
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name..."
            style={{
              width: "70%",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              fontSize: "14px",
              marginRight: "5px",
              backgroundColor: isDay ? "#fff" : "#222",
              color: isDay ? "#000" : "#fff",
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: isDay ? "#0078ff" : "#4b7bec",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 14px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Search
          </button>
        </form>

        {/* Loading */}
        {loading && <p>Loading...</p>}

        {/* Error */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Weather Info */}
        {weather && !loading && (
          <div
            style={{
              background: isDay
                ? "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)"
                : "linear-gradient(135deg, #232526 0%, #414345 100%)",
              borderRadius: "15px",
              padding: "20px",
              marginTop: "10px",
              boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
              transition: "all 0.5s ease-in-out",
            }}
          >
            <h2 style={{ marginBottom: "5px" }}>
              {weather.name}, {weather.sys.country}
            </h2>
            <p
              style={{
                fontSize: "14px",
                opacity: "0.9",
                marginBottom: "10px",
              }}
            >
              {weather.weather[0].description.toUpperCase()}
            </p>
            <h1
              style={{
                fontSize: "40px",
                margin: "10px 0",
                color: isDay ? "#0078ff" : "#4b7bec",
              }}
            >
              {Math.round(weather.main.temp)}°C
            </h1>
            <p>Feels Like: {Math.round(weather.main.feels_like)}°C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
            <p>Pressure: {weather.main.pressure} hPa</p>
            <p>Visibility: {(weather.visibility / 1000).toFixed(1)} km</p>
          </div>
        )}

        {/* Empty State */}
        {!weather && !loading && !error && (
          <div style={{ marginTop: "10px" }}>
            <p>Type a city above to see its weather 🌍</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
