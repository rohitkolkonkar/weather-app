import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/api';

export function useWeather() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnits] = useState('metric');
  
  // Try to load last city from local storage
  const [lastCity, setLastCity] = useState(() => localStorage.getItem('lastCity') || 'London');

  const fetchWeather = useCallback(async (lat, lon, cityName) => {
    setLoading(true);
    setError(null);
    try {
      const [currentData, forecastData] = await Promise.all([
        weatherApi.getWeatherByCoords(lat, lon, units),
        weatherApi.getForecastByCoords(lat, lon, units)
      ]);
      
      setCurrentWeather(currentData);
      setForecast(forecastData);
      
      if (cityName) {
        localStorage.setItem('lastCity', cityName);
        setLastCity(cityName);
      } else if (currentData.name) {
        localStorage.setItem('lastCity', currentData.name);
        setLastCity(currentData.name);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather data');
      setCurrentWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, [units]);

  const fetchWeatherByCity = useCallback(async (city) => {
    setLoading(true);
    setError(null);
    try {
      const currentData = await weatherApi.getWeatherByCity(city, units);
      // Once we have city coords, fetch full data
      await fetchWeather(currentData.coord.lat, currentData.coord.lon, currentData.name);
    } catch (err) {
      setError(err.response?.data?.message || 'City not found');
      setCurrentWeather(null);
      setForecast(null);
      setLoading(false);
    }
  }, [fetchWeather, units]);

  // Initial load
  useEffect(() => {
    if (lastCity) {
      fetchWeatherByCity(lastCity);
    }
  }, [units]); // Refetch if units change

  const toggleUnits = () => {
    setUnits(prev => prev === 'metric' ? 'imperial' : 'metric');
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    units,
    toggleUnits,
    fetchWeatherByCity,
    fetchWeather
  };
}
