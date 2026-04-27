import { useWeather } from '../hooks/useWeather';
import { getBackgroundClass } from '../utils/helpers.jsx';
import SearchBar from './SearchBar';
import CurrentWeather from './CurrentWeather';
import HourlyForecast from './HourlyForecast';
import DailyForecast from './DailyForecast';
import Skeleton from './Skeleton';
import { AlertCircle } from 'lucide-react';

export default function WeatherApp() {
  const { 
    currentWeather, 
    forecast, 
    loading, 
    error, 
    units, 
    toggleUnits, 
    fetchWeatherByCity,
    fetchWeather
  } = useWeather();

  const handleSearch = (city) => {
    fetchWeatherByCity(city);
  };

  const handleLocation = (lat, lon) => {
    fetchWeather(lat, lon);
  };

  // Determine background class based on current weather
  const bgClass = currentWeather 
    ? getBackgroundClass(
        currentWeather.weather[0].id, 
        currentWeather.weather[0].icon.includes('d')
      )
    : 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900';

  return (
    <div className={`min-h-screen transition-colors duration-1000 ${bgClass} py-8 px-4 sm:px-6 lg:px-8 font-sans`}>
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-6">
        
        {/* Header / Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-2">
          <SearchBar onSearch={handleSearch} onLocation={handleLocation} />
          
          <button 
            onClick={toggleUnits}
            className="flex items-center justify-center w-12 h-12 rounded-full glass-panel hover:bg-white/20 transition-colors font-bold text-lg"
            title={`Switch to ${units === 'metric' ? 'Fahrenheit' : 'Celsius'}`}
          >
            {units === 'metric' ? '°F' : '°C'}
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="glass-panel bg-red-500/20 border-red-500/50 text-white p-4 rounded-2xl flex items-center gap-3 animate-fade-in">
            <AlertCircle className="w-6 h-6 text-red-200" />
            <p>{error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && <Skeleton />}

        {/* Weather Content */}
        {!loading && currentWeather && !error && (
          <>
            <CurrentWeather data={currentWeather} units={units} />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <HourlyForecast forecast={forecast} />
              <DailyForecast forecast={forecast} />
            </div>
          </>
        )}
        
        {/* Empty State */}
        {!loading && !currentWeather && !error && (
          <div className="glass-panel rounded-3xl p-12 text-center text-white/70 mt-10">
            <h2 className="text-2xl font-semibold mb-2">Welcome to Weather</h2>
            <p>Search for a city or use your location to get started.</p>
          </div>
        )}

      </div>
    </div>
  );
}
