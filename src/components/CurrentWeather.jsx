import { Droplets, Wind, Thermometer, ChevronDown, ChevronUp } from 'lucide-react';
import { getWeatherIcon, formatTemp } from '../utils/helpers.jsx';

export default function CurrentWeather({ data, units }) {
  if (!data) return null;

  const { weather, main, wind, name, sys } = data;
  const isDay = data.weather[0].icon.includes('d');
  const tempUnit = units === 'metric' ? '°C' : '°F';
  const speedUnit = units === 'metric' ? 'm/s' : 'mph';

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 text-center animate-fade-in">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{name}</h2>
          <p className="text-white/80 capitalize text-lg mt-1">{weather[0].description}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 my-8">
        <div className="text-8xl md:text-9xl text-white/90 drop-shadow-lg">
          {getWeatherIcon(weather[0].id, isDay, "w-32 h-32 md:w-40 md:h-40")}
        </div>
        
        <div className="flex flex-col items-center md:items-start">
          <div className="text-7xl md:text-8xl font-black tracking-tighter">
            {formatTemp(main.temp)}<span className="text-4xl md:text-5xl font-light align-top">{tempUnit}</span>
          </div>
          <div className="flex items-center gap-4 text-white/80 mt-2 text-lg">
            <span className="flex items-center"><ChevronUp className="w-5 h-5 mr-1" />{formatTemp(main.temp_max)}°</span>
            <span className="flex items-center"><ChevronDown className="w-5 h-5 mr-1" />{formatTemp(main.temp_min)}°</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/20">
        <div className="flex flex-col items-center justify-center gap-2">
          <Thermometer className="w-6 h-6 text-white/70" />
          <span className="text-sm text-white/70">Feels like</span>
          <span className="text-lg font-semibold">{formatTemp(main.feels_like)}°</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2 border-l border-r border-white/20">
          <Droplets className="w-6 h-6 text-white/70" />
          <span className="text-sm text-white/70">Humidity</span>
          <span className="text-lg font-semibold">{main.humidity}%</span>
        </div>
        <div className="flex flex-col items-center justify-center gap-2">
          <Wind className="w-6 h-6 text-white/70" />
          <span className="text-sm text-white/70">Wind</span>
          <span className="text-lg font-semibold">{Math.round(wind.speed)} {speedUnit}</span>
        </div>
      </div>
    </div>
  );
}
