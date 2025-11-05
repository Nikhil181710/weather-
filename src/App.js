// src/App.js
import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Replace with your OpenWeatherMap API key
  const API_KEY = 'YOUR_API_KEY_HERE';
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

  // Fetch weather data
  const fetchWeatherData = async (cityName) => {
    if (!cityName.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(
        `${BASE_URL}?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found or API error');
      }
      
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError('Could not fetch weather data. Please check the city name and try again.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeatherData(city);
  };

  // Get weather icon URL
  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Weather App</h1>
          <p className="subtitle">Get real-time weather information</p>
        </header>

        <section className="search-section">
          <form onSubmit={handleSubmit} className="search-form">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter city name (e.g., London, Tokyo, New York)"
              className="search-input"
            />
            <button type="submit" className="search-btn" disabled={loading}>
              {loading ? 'Loading...' : 'Get Weather'}
            </button>
          </form>
        </section>

        <section className="weather-display">
          {loading && (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading weather data...</p>
            </div>
          )}

          {error && (
            <div className="error">
              <p>{error}</p>
            </div>
          )}

          {weatherData && !loading && (
            <div className="weather-card">
              <div className="weather-header">
                <h2 className="city-name">
                  {weatherData.name}, {weatherData.sys.country}
                </h2>
                <div className="weather-icon">
                  <img
                    src={getWeatherIcon(weatherData.weather[0].icon)}
                    alt={weatherData.weather[0].description}
                  />
                </div>
              </div>

              <div className="temperature">
                {Math.round(weatherData.main.temp)}°C
              </div>

              <div className="weather-description">
                {weatherData.weather[0].description}
              </div>

              <div className="weather-details">
                <div className="detail">
                  <div className="detail-value">
                    {weatherData.main.feels_like}°C
                  </div>
                  <div className="detail-label">Feels Like</div>
                </div>

                <div className="detail">
                  <div className="detail-value">
                    {weatherData.main.humidity}%
                  </div>
                  <div className="detail-label">Humidity</div>
                </div>

                <div className="detail">
                  <div className="detail-value">
                    {weatherData.wind.speed} m/s
                  </div>
                  <div className="detail-label">Wind Speed</div>
                </div>

                <div className="detail">
                  <div className="detail-value">
                    {weatherData.main.pressure} hPa
                  </div>
                  <div className="detail-label">Pressure</div>
                </div>
              </div>
            </div>
          )}
        </section>

        <footer className="footer">
          <p>Weather data provided by OpenWeatherMap API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
