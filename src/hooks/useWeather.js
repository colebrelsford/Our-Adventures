import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_WEATHER_KEY;
const EDH_LAT = 38.6826;
const EDH_LON = -121.0771;

// Map OWM condition codes → activity category weights
// weights: { chill, active, adventurous, social, creative, daytrip }
function getActivityWeights(weatherCode, tempF, windMph) {
  const hot   = tempF > 90;
  const warm  = tempF > 72 && tempF <= 90;
  const mild  = tempF > 55 && tempF <= 72;
  const cold  = tempF <= 55;
  const windy = windMph > 18;

  // Thunderstorm / heavy rain
  if (weatherCode >= 200 && weatherCode < 300)
    return { chill: 5, active: 0, adventurous: 0, social: 3, creative: 5, daytrip: 0 };
  // Drizzle / light rain
  if (weatherCode >= 300 && weatherCode < 600)
    return { chill: 4, active: 2, adventurous: 1, social: 4, creative: 5, daytrip: 1 };
  // Snow
  if (weatherCode >= 600 && weatherCode < 700)
    return { chill: 3, active: 4, adventurous: 5, social: 3, creative: 3, daytrip: 4 };
  // Fog / haze
  if (weatherCode >= 700 && weatherCode < 800)
    return { chill: 4, active: 3, adventurous: 2, social: 3, creative: 5, daytrip: 1 };

  // Clear sky
  if (weatherCode === 800) {
    if (hot)  return { chill: 2, active: 4, adventurous: 3, social: 4, creative: 2, daytrip: 5 };
    if (warm) return { chill: 3, active: 5, adventurous: 5, social: 4, creative: 2, daytrip: 5 };
    if (mild) return { chill: 3, active: 5, adventurous: 5, social: 4, creative: 3, daytrip: 5 };
    if (cold) return { chill: 4, active: 3, adventurous: 4, social: 3, creative: 4, daytrip: 3 };
  }
  // Partly cloudy
  if (weatherCode >= 801 && weatherCode <= 804) {
    if (windy) return { chill: 3, active: 4, adventurous: 3, social: 3, creative: 4, daytrip: 3 };
    return { chill: 3, active: 5, adventurous: 4, social: 4, creative: 3, daytrip: 4 };
  }
  return { chill: 3, active: 3, adventurous: 3, social: 3, creative: 3, daytrip: 3 };
}

function getWeatherMood(weatherCode, tempF) {
  if (weatherCode >= 200 && weatherCode < 300) return { label: 'Stormy', emoji: '⛈️', tip: 'Perfect indoor creative day', color: '#7B6CF6' };
  if (weatherCode >= 300 && weatherCode < 600) return { label: 'Rainy', emoji: '🌧️', tip: 'Great for cozy indoor activities', color: '#60A5FA' };
  if (weatherCode >= 600 && weatherCode < 700) return { label: 'Snowy', emoji: '❄️', tip: 'Head up to Tahoe for snow fun!', color: '#BAE6FD' };
  if (weatherCode >= 700 && weatherCode < 800) return { label: 'Misty', emoji: '🌫️', tip: 'Atmospheric — great for photography', color: '#94a3b8' };
  if (weatherCode === 800) {
    if (tempF > 95) return { label: 'Scorching', emoji: '🔥', tip: 'Water activities only — hit the lake', color: '#F87171' };
    if (tempF > 82) return { label: 'Hot & Sunny', emoji: '☀️', tip: 'Lake day or early morning hike', color: '#F59E0B' };
    return { label: 'Clear & Beautiful', emoji: '🌤️', tip: 'Perfect day for anything outdoors', color: '#34D399' };
  }
  if (weatherCode >= 801 && weatherCode <= 802) return { label: 'Partly Cloudy', emoji: '⛅', tip: 'Ideal hiking weather', color: '#34D399' };
  if (weatherCode >= 803) return { label: 'Cloudy', emoji: '☁️', tip: 'Good for active or social day', color: '#94a3b8' };
  return { label: 'Nice Out', emoji: '🌡️', tip: 'Good day for activities', color: '#34D399' };
}

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(false);

  useEffect(() => {
    if (!API_KEY) { setLoading(false); setError(true); return; }

    const fetchWeather = async () => {
      try {
        const [currentRes, forecastRes] = await Promise.all([
          fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${EDH_LAT}&lon=${EDH_LON}&appid=${API_KEY}&units=imperial`),
          fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${EDH_LAT}&lon=${EDH_LON}&appid=${API_KEY}&units=imperial&cnt=24`),
        ]);

        if (!currentRes.ok) throw new Error('Weather fetch failed');

        const current  = await currentRes.json();
        const fcast    = await forecastRes.json();

        const tempF    = Math.round(current.main.temp);
        const feelsF   = Math.round(current.main.feels_like);
        const humidity = current.main.humidity;
        const windMph  = Math.round(current.wind.speed);
        const code     = current.weather[0].id;
        const desc     = current.weather[0].description;
        const icon     = current.weather[0].icon;
        const mood     = getWeatherMood(code, tempF);
        const weights  = getActivityWeights(code, tempF, windMph);

        setWeather({ tempF, feelsF, humidity, windMph, code, desc, icon, mood, weights, city: current.name });

        // Next 5 days (pick midday reading per day)
        const days = {};
        (fcast.list || []).forEach(item => {
          const date = item.dt_txt.split(' ')[0];
          const hour = parseInt(item.dt_txt.split(' ')[1]);
          if (!days[date] || hour === 12) days[date] = item;
        });
        const dailyForecast = Object.entries(days).slice(0, 5).map(([date, item]) => ({
          date,
          label: new Date(date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          tempHigh: Math.round(item.main.temp_max),
          tempLow:  Math.round(item.main.temp_min),
          code:     item.weather[0].id,
          desc:     item.weather[0].description,
          mood:     getWeatherMood(item.weather[0].id, item.main.temp_max),
        }));
        setForecast(dailyForecast);
      } catch (e) {
        console.error('Weather error:', e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    // Refresh every 30 minutes
    const interval = setInterval(fetchWeather, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { weather, forecast, loading, error };
}
