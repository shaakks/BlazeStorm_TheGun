import React from 'react';

export default function FlightPanel({ flightData }) {
  const { jeddahCount, madinahCount, totalCount, isLive, jeddahFlights, madinahFlights } = flightData;

  // Show top 5 most recent flights combined
  const recentFlights = [...(jeddahFlights || []), ...(madinahFlights || [])]
    .sort((a, b) => (b.arrivalTime || 0) - (a.arrivalTime || 0))
    .slice(0, 5);

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          ✈️ Flight Arrivals (2h)
        </h3>
        <span className={`text-[10px] px-2 py-0.5 rounded-full ${isLive ? 'bg-green-900 text-green-300' : 'bg-slate-700 text-slate-400'}`}>
          {isLive ? '● LIVE' : '○ MOCK'}
        </span>
      </div>

      {/* Airport breakdown */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-slate-800/50 rounded p-2 text-center">
          <div className="text-lg font-bold text-blue-400">{jeddahCount}</div>
          <div className="text-[10px] text-slate-500">OEJN · Jeddah</div>
        </div>
        <div className="bg-slate-800/50 rounded p-2 text-center">
          <div className="text-lg font-bold text-blue-400">{madinahCount}</div>
          <div className="text-[10px] text-slate-500">OEMA · Madinah</div>
        </div>
      </div>

      {/* Total */}
      <div className="text-center mb-3 py-2 bg-slate-800/30 rounded">
        <span className="text-2xl font-bold text-white">{totalCount}</span>
        <span className="text-xs text-slate-400 ml-2">total arrivals</span>
      </div>

      {/* Recent flights list */}
      {recentFlights.length > 0 && (
        <div className="space-y-1">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Recent</div>
          {recentFlights.map((f, i) => (
            <div key={i} className="flex justify-between items-center text-xs py-1 border-b border-slate-800 last:border-0">
              <span className="text-slate-300 font-mono">{f.callsign || f.icao24 || '—'}</span>
              <span className="text-slate-500">{f.airline || f.estDepartureAirport || ''}</span>
              <span className="text-slate-600 text-[10px]">
                {f.arrivalTime ? new Date(f.arrivalTime * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
