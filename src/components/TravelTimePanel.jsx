import React from 'react';
import { getRoadCongestion, getTrainOccupancy } from '../utils/congestion.js';

// Base travel times in minutes (normal conditions)
const ROUTES = [
  {
    from: 'Makkah',
    to: 'Madinah',
    modes: [
      { icon: '🚄', name: 'Haramain Rail', baseTime: 140, affectedByPressure: false },
      { icon: '🚌', name: 'SAPTCO Bus', baseTime: 330, affectedByPressure: true },
      { icon: '🚕', name: 'Taxi / Careem', baseTime: 300, affectedByPressure: true },
    ],
  },
  {
    from: 'Jeddah Airport',
    to: 'Makkah',
    modes: [
      { icon: '🚄', name: 'Haramain Rail', baseTime: 35, affectedByPressure: false },
      { icon: '🚕', name: 'Taxi / Careem', baseTime: 60, affectedByPressure: true },
    ],
  },
  {
    from: 'Madinah Airport',
    to: 'Madinah City',
    modes: [
      { icon: '🚌', name: 'Shuttle', baseTime: 20, affectedByPressure: true },
      { icon: '🚕', name: 'Taxi', baseTime: 15, affectedByPressure: true },
    ],
  },
];

// Pressure multiplier for road travel
function getMultiplier(pressure) {
  if (pressure >= 80) return 1.8;  // Critical — almost double
  if (pressure >= 60) return 1.4;  // High — significant delay
  if (pressure >= 30) return 1.15; // Elevated — slight delay
  return 1.0;                      // Normal
}

function formatTime(minutes) {
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}

function getDelayBadge(multiplier) {
  if (multiplier >= 1.8) return { text: '+80%', color: 'text-red-400 bg-red-900/30' };
  if (multiplier >= 1.4) return { text: '+40%', color: 'text-orange-400 bg-orange-900/30' };
  if (multiplier >= 1.15) return { text: '+15%', color: 'text-yellow-400 bg-yellow-900/30' };
  return null;
}

export default function TravelTimePanel({ pressure, totalFlights }) {
  const multiplier = getMultiplier(pressure);
  const delayBadge = getDelayBadge(multiplier);
  const roadCongestion = getRoadCongestion(pressure);
  const trainOcc = getTrainOccupancy(totalFlights || 0);

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          ⏱️ Estimated Travel Times
        </h3>
        {delayBadge && (
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${delayBadge.color}`}>
            Road delays {delayBadge.text}
          </span>
        )}
      </div>

      {/* Congestion summary badges */}
      <div className="flex gap-2 mb-3">
        <div className="flex-1 flex items-center gap-1.5 bg-slate-800/50 rounded px-2 py-1.5">
          <span className="text-sm">{roadCongestion.icon}</span>
          <div>
            <div className="text-[9px] text-slate-500">Highway</div>
            <div className="text-[10px] font-semibold" style={{ color: roadCongestion.color }}>{roadCongestion.label}</div>
          </div>
        </div>
        <div className="flex-1 flex items-center gap-1.5 bg-slate-800/50 rounded px-2 py-1.5">
          <span className="text-sm">{trainOcc.icon}</span>
          <div>
            <div className="text-[9px] text-slate-500">Train</div>
            <div className="text-[10px] font-semibold" style={{ color: trainOcc.color }}>{trainOcc.pct}% — {trainOcc.label}</div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {ROUTES.map((route, ri) => (
          <div key={ri}>
            <div className="text-[10px] text-slate-500 font-semibold mb-1.5">
              {route.from} → {route.to}
            </div>
            <div className="space-y-1">
              {route.modes.map((mode, mi) => {
                const adjustedTime = mode.affectedByPressure
                  ? mode.baseTime * multiplier
                  : mode.baseTime;
                const isDelayed = mode.affectedByPressure && multiplier > 1.0;
                const normalTime = formatTime(mode.baseTime);
                const currentTime = formatTime(adjustedTime);

                return (
                  <div key={mi} className="flex items-center justify-between text-xs py-1 px-2 rounded bg-slate-800/30">
                    <div className="flex items-center gap-2">
                      <span>{mode.icon}</span>
                      <span className="text-slate-300">{mode.name}</span>
                      {!mode.affectedByPressure && (
                        <span className="text-[8px] text-cyan-400 bg-cyan-900/30 px-1.5 py-0.5 rounded-full font-bold">
                          FIXED
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {isDelayed && (
                        <span className="text-[10px] text-slate-600 line-through">{normalTime}</span>
                      )}
                      <span className={`font-semibold ${
                        isDelayed ? 'text-orange-400' : 'text-green-400'
                      }`}>
                        {currentTime}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Explanation footer */}
      <div className="mt-3 pt-2 border-t border-slate-700 text-[9px] text-slate-600 text-center">
        {multiplier > 1.0
          ? `Road times adjusted ×${multiplier.toFixed(1)} due to corridor pressure (${pressure}/100). Rail unaffected.`
          : 'Normal conditions — no delays expected.'}
      </div>
    </div>
  );
}
