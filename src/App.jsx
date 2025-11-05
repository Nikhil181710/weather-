import React, { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const [city, setCity] = useState('London') // Default to London for testing
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [debug, setDebug] = useState({})

  // API configuration with detailed debug logging
  console.log('Component mounted - checking environment...')
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
  console.log('API Key status:', API_KEY ? 'Found' : 'Missing')
  // Using API version 2.5 explicitly
  const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'
  
  // Check API key on mount
  useEffect(() => {
    if (!API_KEY) {
      setError('API key is missing. Please add it to .env file')
      return
    }
    
    // Validate API key with a test request
    fetch(`${BASE_URL}?q=London&appid=${API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => {
        if (data.cod === 401) {
          setError('Invalid API key. Please check your OpenWeatherMap API key')
          console.error('API Key validation failed:', data.message)
        }
      })
      .catch(err => {
        setError('Error validating API key')
        console.error('Validation error:', err)
      })
  }, [])

  // Debug effect
  useEffect(() => {
    const debugInfo = {
      apiKey: API_KEY ? `${API_KEY.substring(0, 5)}...` : 'Missing',
      baseUrl: BASE_URL,
      timestamp: new Date().toISOString()
    }
    console.log('Debug Info:', debugInfo)
    setDebug(debugInfo)
  }, [])

  const fetchWeatherData = async (cityName) => {
    if (!cityName.trim()) {
      setError('Please enter a city name')
      return
    }

    setLoading(true)
    setError('')
    console.log('Starting weather fetch for:', cityName)

    try {
      // Log full request details
      const url = `${BASE_URL}?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      console.log('Request URL:', url.replace(API_KEY, 'API_KEY_HIDDEN'))
      
      const response = await fetch(url)
      console.log('Response status:', response.status)
      
      const data = await response.json()
      console.log('Response data:', data)
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch weather data')
      }
      
      console.log('Weather data received successfully')
      setWeatherData(data)
    } catch (err) {
      console.error('Fetch error:', err)
      setError(`Error: ${err.message} (Key: ${API_KEY ? 'Present' : 'Missing'})`)
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    fetchWeatherData(city)
  }

  const getWeatherIcon = (iconCode) => `https://openweathermap.org/img/wn/${iconCode}@2x.png`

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
                  <img src={getWeatherIcon(weatherData.weather[0].icon)} alt={weatherData.weather[0].description} />
                </div>
              </div>

              <div className="temperature">{Math.round(weatherData.main.temp)}°C</div>

              <div className="weather-description">{weatherData.weather[0].description}</div>

              <div className="weather-details">
                <div className="detail">
                  <div className="detail-value">{weatherData.main.feels_like}°C</div>
                  <div className="detail-label">Feels Like</div>
                </div>

                <div className="detail">
                  <div className="detail-value">{weatherData.main.humidity}%</div>
                  <div className="detail-label">Humidity</div>
                </div>

                <div className="detail">
                  <div className="detail-value">{weatherData.wind.speed} m/s</div>
                  <div className="detail-label">Wind Speed</div>
                </div>

                <div className="detail">
                  <div className="detail-value">{weatherData.main.pressure} hPa</div>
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
  )
}

export default App
