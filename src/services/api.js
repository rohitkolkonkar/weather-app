import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'http://api.openweathermap.org/geo/1.0';

export const weatherApi = {
  // Get weather by query
  getWeatherByCity: async (city, units = 'metric') => {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { q: city, appid: API_KEY, units }
    });
    return response.data;
  },

  // Get weather by coordinates
  getWeatherByCoords: async (lat, lon, units = 'metric') => {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: { lat, lon, appid: API_KEY, units }
    });
    return response.data;
  },

  // Get forecast by coordinates (3 hour / 5 days)
  getForecastByCoords: async (lat, lon, units = 'metric') => {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: { lat, lon, appid: API_KEY, units }
    });
    return response.data;
  },

  // Search cities for autocomplete
  searchCities: async (query) => {
    if (!query) return [];
    try {
      const response = await axios.get(`${GEO_URL}/direct`, {
        params: { q: query, limit: 5, appid: API_KEY }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching cities:', error);
      return [];
    }
  }
};
