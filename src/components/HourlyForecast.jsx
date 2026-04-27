import { Clock } from 'lucide-react';
import { getWeatherIcon, formatTemp, formatTime } from '../utils/helpers.jsx';

export default function HourlyForecast({ forecast }) {
  if (!forecast) return null;

  // Get next 24 hours (8 items as it's 3-hour intervals)
  const hourlyData = forecast.list.slice(0, 8);
  const timezoneOffset = forecast.city.timezone;

  return (
    <div className="glass-panel rounded-3xl p-6 animate-fade-in" style={{animationDelay: '100ms'}}>
      <div className="flex items-center gap-2 mb-6 text-white/80 border-b border-white/20 pb-4">
        <Clock className="w-5 h-5" />
        <h3 className="font-semibold uppercase tracking-wider text-sm">24-Hour Forecast</h3>
      </div>
      
      <div className="flex overflow-x-auto hide-scrollbar gap-6 pb-2 -mx-2 px-2">
        {hourlyData.map((item, index) => {
          const isDay = item.weather[0].icon.includes('d');
          
          return (
            <div key={item.dt} className="flex flex-col items-center justify-between min-w-[4rem] gap-4">
              <span className="text-sm font-medium text-white/90">
                {index === 0 ? 'Now' : formatTime(item.dt, timezoneOffset)}
              </span>
              
              <div className="text-white">
                {getWeatherIcon(item.weather[0].id, isDay, "w-8 h-8")}
              </div>
              
              <span className="text-lg font-bold">
                {formatTemp(item.main.temp)}°
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
