import React from 'react';

export default function DemoControls({ overrides, setOverrides, demoMode, setDemoMode }) {
  if (!demoMode) {
    return (
      <div className="bg-dark-card border border-dark-border rounded-lg p-4">
        <button
          onClick={() => setDemoMode(true)}
          className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded transition-colors"
        >
          🎮 Enable Demo Mode
        </button>
        <p className="text-[10px] text-slate-500 mt-2 text-center">
          Override live data with manual controls for your demo
        </p>
      </div>
    );
  }

  return (
    <div className="bg-dark-card border border-indigo-500/50 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          🎮 Demo Controls
        </h3>
        <button
          onClick={() => {
            setDemoMode(false);
            setOverrides({ flightCount: null, temp: null, dustStorm: false });
          }}
          className="text-[10px] text-slate-500 hover:text-slate-300 transition-colors"
        >
          ✕ Disable
        </button>
      </div>

      {/* Flight count slider */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
          <label className="text-[11px] text-slate-400">✈️ Flights (2h window)</label>
          <span className="text-sm font-bold text-blue-400">{overrides.flightCount ?? 22}</span>
        </div>
        <input
          type="range"
          min="0"
          max="60"
          value={overrides.flightCount ?? 22}
          onChange={(e) => setOverrides((prev) => ({ ...prev, flightCount: parseInt(e.target.value) }))}
          className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-[9px] text-slate-600 mt-0.5">
          <span>0</span>
          <span>15</span>
          <span>30</span>
          <span>60</span>
        </div>
      </div>

      {/* Temperature slider */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1">
          <label className="text-[11px] text-slate-400">🌡️ Temperature (°C)</label>
          <span className="text-sm font-bold text-orange-400">{overrides.temp ?? 42}°C</span>
        </div>
        <input
          type="range"
          min="20"
          max="55"
          value={overrides.temp ?? 42}
          onChange={(e) => setOverrides((prev) => ({ ...prev, temp: parseInt(e.target.value) }))}
          className="w-full h-1.5 bg-slate-700 rounded-full appearance-none cursor-pointer accent-orange-500"
        />
        <div className="flex justify-between text-[9px] text-slate-600 mt-0.5">
          <span>20°C</span>
          <span>35°C</span>
          <span>45°C</span>
          <span>55°C</span>
        </div>
      </div>

      {/* Dust storm toggle */}
      <div className="flex items-center justify-between p-2 bg-slate-800/50 rounded">
        <span className="text-[11px] text-slate-400">🌪️ Simulate Dust Storm</span>
        <button
          onClick={() => setOverrides((prev) => ({ ...prev, dustStorm: !prev.dustStorm }))}
          className={`relative w-10 h-5 rounded-full transition-colors ${
            overrides.dustStorm ? 'bg-red-600' : 'bg-slate-600'
          }`}
        >
          <span
            className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
              overrides.dustStorm ? 'translate-x-5' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>

      {overrides.dustStorm && (
        <div className="mt-2 p-2 bg-red-900/30 border border-red-800 rounded text-[10px] text-red-300">
          🌪️ Dust storm active — weather score locked at 100
        </div>
      )}
    </div>
  );
}
