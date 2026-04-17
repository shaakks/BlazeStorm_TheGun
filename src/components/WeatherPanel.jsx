import React from 'react';
import { DUST_STORM_CODE } from '../utils/constants.js';

function getWeatherEmoji(code) {
  if (code === DUST_STORM_CODE) return '🌪️';
  if (code >= 200 && code < 300) return '⛈️';
  if (code >= 300 && code < 500) return '🌧️';
  if (code >= 500 && code < 600) return '🌧️';
  if (code >= 700 && code < 800) return '🌫️';
  if (code === 800) return '☀️';
  if (code > 800) return '⛅';
  return '🌡️';
}

function getTempColor(temp) {
  if (temp >= 45) return 'text-red-400';
  if (temp >= 40) return 'text-orange-400';
  if (temp >= 35) return 'text-yellow-400';
  return 'text-green-400';
}

export default function WeatherPanel({ weatherData }) {
  const { weather, isLive } = weatherData;

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          🌡️ Corridor Weather
        </h3>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${isLive ? 'bg-green-900 text-green-300' : 'bg-slate-700 text-slate-400'}`}>
          {isLive ? '● LIVE' : '○ MOCK'}
        </span>
      </div>

      <div className="space-y-2">
        {Object.entries(weather).map(([key, w]) => (
          <div key={key} className="bg-slate-800/50 rounded p-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl">{getWeatherEmoji(w.weatherCode)}</span>
              <div>
                <div className="text-sm font-semibold text-slate-200">{w.city}</div>
                <div className="text-[10px] text-slate-500 capitalize">{w.description}</div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-lg font-bold ${getTempColor(w.temp)}`}>
                {w.temp}°C
              </div>
              <div className="text-[10px] text-slate-500">
                Feels {w.feelsLike}°C
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dust storm warning */}
      {Object.values(weather).some((w) => w.weatherCode === DUST_STORM_CODE) && (
        <div className="mt-3 p-2 bg-red-900/30 border border-red-800 rounded text-xs text-red-300 flex items-center gap-2">
          <span>🌪️</span>
          <span>Active dust storm detected along the corridor</span>
        </div>
      )}
    </div>
  );
}
