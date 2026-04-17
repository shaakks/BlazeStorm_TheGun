import React from 'react';

export default function AlertBanner({ alertLevel, pressure }) {
  if (!alertLevel) return null;

  const isCritical = pressure > 80;

  return (
    <div
      className={`w-full px-4 py-3 flex items-center justify-between text-white font-semibold text-sm ${isCritical ? 'pulse-alert' : ''}`}
      style={{ backgroundColor: alertLevel.color }}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">
          {pressure <= 30 ? '✅' : pressure <= 60 ? '⚠️' : pressure <= 80 ? '🔶' : '🚨'}
        </span>
        <span>{alertLevel.message}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs opacity-80">PRESSURE</span>
        <span className="text-xl font-bold">{pressure}</span>
        <span className="text-xs opacity-80">/100</span>
      </div>
    </div>
  );
}
