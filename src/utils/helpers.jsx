import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, Moon, Sun } from 'lucide-react';
import { format } from 'date-fns';

export const getWeatherIcon = (conditionCode, isDay = true, className = "w-6 h-6") => {
  if (conditionCode >= 200 && conditionCode < 300) return <CloudLightning className={className} />;
  if (conditionCode >= 300 && conditionCode < 400) return <CloudDrizzle className={className} />;
  if (conditionCode >= 500 && conditionCode < 600) return <CloudRain className={className} />;
  if (conditionCode >= 600 && conditionCode < 700) return <CloudSnow className={className} />;
  if (conditionCode >= 700 && conditionCode < 800) return <CloudFog className={className} />;
  if (conditionCode === 800) return isDay ? <Sun className={className} /> : <Moon className={className} />;
  if (conditionCode > 800) return <Cloud className={className} />;
  return <Sun className={className} />;
};

export const getBackgroundClass = (conditionCode, isDay = true) => {
  if (!isDay) return 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900';
  
  if (conditionCode >= 200 && conditionCode < 600) {
    // Rain / Storm
    return 'bg-gradient-to-br from-slate-700 via-slate-600 to-slate-800';
  }
  if (conditionCode >= 600 && conditionCode < 700) {
    // Snow
    return 'bg-gradient-to-br from-blue-100 via-slate-200 to-blue-200';
  }
  if (conditionCode >= 700 && conditionCode < 800) {
    // Fog / Atmosphere
    return 'bg-gradient-to-br from-slate-400 via-slate-300 to-slate-400';
  }
  if (conditionCode === 800) {
    // Clear
    return 'bg-gradient-to-br from-sky-400 via-blue-400 to-sky-500';
  }
  if (conditionCode > 800) {
    // Cloudy
    return 'bg-gradient-to-br from-blue-300 via-slate-300 to-slate-400';
  }
  return 'bg-gradient-to-br from-sky-400 via-blue-400 to-sky-500';
};

export const formatTemp = (temp) => Math.round(temp);

export const formatTime = (timestamp, timezoneOffset = 0) => {
  // OpenWeatherMap provides timestamp in UTC and timezone offset in seconds
  // But for simple display of local times of the searched city, we adjust it:
  const date = new Date((timestamp + timezoneOffset) * 1000);
  // We use UTC methods to prevent local browser timezone from affecting it
  let hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12; 
  return `${hours}:${minutes < 10 ? '0'+minutes : minutes} ${ampm}`;
};

export const formatDay = (timestamp, timezoneOffset = 0) => {
  const date = new Date((timestamp + timezoneOffset) * 1000);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[date.getUTCDay()];
};
