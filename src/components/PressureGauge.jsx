import React from 'react';

function getFlightExplanation(flightScore, flightCount) {
  if (flightScore >= 90) return `${flightCount} flights — extreme arrival volume`;
  if (flightScore >= 60) return `${flightCount} flights — heavy arrival traffic`;
  if (flightScore >= 30) return `${flightCount} flights — moderate arrivals`;
  return `${flightCount} flights — light traffic`;
}

function getWeatherExplanation(weatherScore, temp, isDust) {
  if (isDust) return `Dust storm active — visibility hazard`;
  if (weatherScore >= 100) return `${temp}°C — extreme heat, dangerous conditions`;
  if (weatherScore >= 70) return `${temp}°C — very hot, heat risk for pilgrims`;
  if (weatherScore >= 40) return `${temp}°C — hot, caution advised`;
  return `${temp}°C — comfortable conditions`;
}

export default function PressureGauge({ pressure, alertLevel, flightScore, weatherScore, flightCount, worstTemp, isDustStorm }) {
  // SVG arc gauge
  const radius = 60;
  const circumference = Math.PI * radius; // half circle
  const offset = circumference - (pressure / 100) * circumference;

  const flightExplain = getFlightExplanation(flightScore, flightCount || 0);
  const weatherExplain = getWeatherExplanation(weatherScore, worstTemp || 0, isDustStorm);

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
        Corridor Pressure
      </h3>

      {/* Gauge arc */}
      <div className="flex justify-center mb-3">
        <svg width="160" height="90" viewBox="0 0 160 90">
          {/* Background arc */}
          <path
            d="M 10 80 A 60 60 0 0 1 150 80"
            fill="none"
            stroke="#334155"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Pressure arc */}
          <path
            d="M 10 80 A 60 60 0 0 1 150 80"
            fill="none"
            stroke={alertLevel?.color || '#22c55e'}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={offset}
            className="pressure-transition"
          />
          {/* Center text */}
          <text x="80" y="70" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold">
            {pressure}
          </text>
          <text x="80" y="85" textAnchor="middle" fill="#94a3b8" fontSize="10">
            / 100
          </text>
        </svg>
      </div>

      {/* Level badge */}
      <div className="text-center mb-3">
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: alertLevel?.color || '#22c55e' }}
        >
          {alertLevel?.level || 'Normal'}
        </span>
      </div>

      {/* Score breakdown with explanations */}
      <div className="space-y-3 text-xs">
        {/* Flight score */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-400">✈️ Flight Score</span>
            <span className="text-slate-300 font-semibold">{flightScore}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden mb-1">
            <div
              className="h-full bg-blue-400 rounded-full pressure-transition"
              style={{ width: `${flightScore}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500">{flightExplain}</p>
        </div>

        {/* Weather score */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-slate-400">🌡️ Weather Score</span>
            <span className="text-slate-300 font-semibold">{weatherScore}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden mb-1">
            <div
              className="h-full bg-orange-400 rounded-full pressure-transition"
              style={{ width: `${weatherScore}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500">{weatherExplain}</p>
        </div>

        {/* Formula explanation */}
        <div className="pt-2 border-t border-slate-700">
          <p className="text-[10px] text-slate-500 text-center">
            Pressure = (Flight × 0.6) + (Weather × 0.4)
          </p>
          <p className="text-[10px] text-slate-600 text-center mt-0.5">
            ({flightScore} × 0.6) + ({weatherScore} × 0.4) = {pressure}
          </p>
        </div>
      </div>
    </div>
  );
}
