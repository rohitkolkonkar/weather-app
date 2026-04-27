import { CalendarDays } from 'lucide-react';
import { getWeatherIcon, formatTemp, formatDay } from '../utils/helpers.jsx';

export default function DailyForecast({ forecast }) {
  if (!forecast) return null;

  // Filter to get one forecast per day (around noon)
  const dailyData = forecast.list.filter(item => item.dt_txt.includes('12:00:00'));
  const timezoneOffset = forecast.city.timezone;

  return (
    <div className="glass-panel rounded-3xl p-6 animate-fade-in" style={{animationDelay: '200ms'}}>
      <div className="flex items-center gap-2 mb-6 text-white/80 border-b border-white/20 pb-4">
        <CalendarDays className="w-5 h-5" />
        <h3 className="font-semibold uppercase tracking-wider text-sm">5-Day Forecast</h3>
      </div>
      
      <div className="flex flex-col gap-4">
        {dailyData.map((item, index) => {
          const isDay = true; // Always show day icon for daily forecast
          
          return (
            <div key={item.dt} className="flex items-center justify-between py-2 border-b border-white/10 last:border-0">
              <span className="w-24 text-base font-medium text-white/90">
                {index === 0 ? 'Today' : formatDay(item.dt, timezoneOffset)}
              </span>
              
              <div className="flex items-center justify-center flex-1">
                {getWeatherIcon(item.weather[0].id, isDay, "w-8 h-8")}
                <span className="text-sm text-white/70 ml-2 capitalize w-20 truncate hidden sm:inline-block">
                  {item.weather[0].description}
                </span>
              </div>
              
              <div className="flex justify-end gap-4 w-24">
                <span className="font-bold">{formatTemp(item.main.temp_max)}°</span>
                <span className="text-white/60">{formatTemp(item.main.temp_min)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
