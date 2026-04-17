import { useState, useEffect, useCallback } from 'react';
import { OWM_API_KEY, OWM_BASE_URL } from '../utils/constants.js';
import { mockWeatherData, getWorstWeather } from '../data/mockWeather.js';

const CITIES = [
  { key: 'makkah', query: 'Mecca,SA' },
  { key: 'jeddah', query: 'Jeddah,SA' },
  { key: 'madinah', query: 'Medina,SA' },
];

/**
 * Fetches weather for Makkah, Jeddah, Madinah from OpenWeatherMap.
 * Falls back to mock data if API key is missing or API fails.
 *
 * @param {object|null} overrides — { temp, weatherCode } from demo sliders
 */
export default function useWeatherData(overrides = null) {
  const [data, setData] = useState({
    weather: mockWeatherData,
    worstTemp: 42,
    worstCode: 800,
    isLive: false,
    loading: false,
    error: null,
  });

  const fetchWeather = useCallback(async () => {
    if (overrides) return; // demo mode, skip API
    if (!OWM_API_KEY || OWM_API_KEY === 'YOUR_API_KEY_HERE') {
      // No key configured, use mock data silently
      const worst = getWorstWeather(mockWeatherData);
      setData({
        weather: mockWeatherData,
        worstTemp: worst.temp,
        worstCode: worst.weatherCode,
        isLive: false,
        loading: false,
        error: 'No API key configured',
      });
      return;
    }

    setData((prev) => ({ ...prev, loading: true }));

    try {
      const results = await Promise.allSettled(
        CITIES.map(({ query }) =>
          fetch(`${OWM_BASE_URL}?q=${query}&appid=${OWM_API_KEY}&units=metric`)
            .then((r) => {
              if (!r.ok) throw new Error(`HTTP ${r.status}`);
              return r.json();
            })
        )
      );

      const weather = {};
      let anySuccess = false;

      CITIES.forEach(({ key }, i) => {
        if (results[i].status === 'fulfilled') {
          const d = results[i].value;
          weather[key] = {
            city: d.name,
            temp: Math.round(d.main.temp),
            feelsLike: Math.round(d.main.feels_like),
            humidity: d.main.humidity,
            windSpeed: Math.round(d.wind.speed * 3.6), // m/s → km/h
            weatherCode: d.weather[0]?.id || 800,
            description: d.weather[0]?.description || 'Unknown',
            icon: d.weather[0]?.icon || '01d',
          };
          anySuccess = true;
        } else {
          weather[key] = mockWeatherData[key]; // fallback per city
        }
      });

      if (!anySuccess) throw new Error('All weather API calls failed');

      const worst = getWorstWeather(weather);
      setData({
        weather,
        worstTemp: worst.temp,
        worstCode: worst.weatherCode,
        isLive: true,
        loading: false,
        error: null,
      });
    } catch (err) {
      console.warn('OpenWeatherMap unavailable, using mock data:', err.message);
      const worst = getWorstWeather(mockWeatherData);
      setData({
        weather: mockWeatherData,
        worstTemp: worst.temp,
        worstCode: worst.weatherCode,
        isLive: false,
        loading: false,
        error: err.message,
      });
    }
  }, [overrides]);

  // Apply demo overrides
  useEffect(() => {
    if (overrides) {
      setData((prev) => ({
        ...prev,
        worstTemp: overrides.temp ?? prev.worstTemp,
        worstCode: overrides.weatherCode ?? prev.worstCode,
        isLive: false,
      }));
    }
  }, [overrides]);

  // Initial fetch + poll every 5 minutes
  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000);
    return () => clearInterval(interval);
  }, [fetchWeather]);

  return data;
}
