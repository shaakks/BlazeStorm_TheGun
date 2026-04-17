import React, { useState } from 'react';
import { TRANSPORT_INFO } from '../utils/constants.js';

function RouteRow({ route }) {
  return (
    <div className="flex items-center justify-between text-[11px] py-1.5 border-b border-slate-800 last:border-0">
      <div className="text-slate-300">
        {route.from} → {route.to}
      </div>
      <div className="flex items-center gap-3">
        <span className="text-slate-400">{route.time}</span>
        <span className="text-green-400 font-semibold">{route.price}</span>
      </div>
    </div>
  );
}

function TransportCard({ transport, isOpen, onToggle }) {
  return (
    <div className="bg-slate-800/50 rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-2.5 hover:bg-slate-700/30 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{transport.icon}</span>
          <div>
            <div className="text-xs font-semibold text-slate-200">{transport.name}</div>
            <div className="text-[10px] text-slate-500">{transport.operator || transport.providers?.join(', ')}</div>
          </div>
        </div>
        <span className="text-slate-500 text-xs">{isOpen ? '▼' : '▶'}</span>
      </button>

      {isOpen && (
        <div className="px-2.5 pb-2.5">
          {/* Routes */}
          <div className="mb-2">
            {transport.routes.map((route, i) => (
              <RouteRow key={i} route={route} />
            ))}
          </div>

          {/* Extra info */}
          <div className="space-y-1">
            {transport.frequency && (
              <div className="text-[10px] text-slate-500">
                <span className="text-slate-400">Frequency:</span> {transport.frequency}
              </div>
            )}
            {transport.maxSpeed && (
              <div className="text-[10px] text-slate-500">
                <span className="text-slate-400">Max speed:</span> {transport.maxSpeed}
              </div>
            )}
            {transport.booking && (
              <div className="text-[10px] text-slate-500">
                <span className="text-slate-400">Booking:</span> {transport.booking}
              </div>
            )}
            {transport.note && (
              <div className="text-[10px] text-blue-400/80 mt-1 leading-relaxed">
                💡 {transport.note}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TransportPanel() {
  const [openCard, setOpenCard] = useState('haramainRail');

  const transports = [
    { key: 'haramainRail', data: TRANSPORT_INFO.haramainRail },
    { key: 'saptcoBus', data: TRANSPORT_INFO.saptcoBus },
    { key: 'taxi', data: TRANSPORT_INFO.taxi },
  ];

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          🚏 Pilgrim Transport Options
        </h3>
      </div>

      <div className="space-y-2">
        {transports.map(({ key, data }) => (
          <TransportCard
            key={key}
            transport={data}
            isOpen={openCard === key}
            onToggle={() => setOpenCard(openCard === key ? null : key)}
          />
        ))}
      </div>

      {/* Map legend */}
      <div className="mt-3 pt-2 border-t border-slate-700 flex items-center gap-4 text-[10px] text-slate-500">
        <div className="flex items-center gap-1">
          <span className="w-4 h-0.5 bg-cyan-400 rounded inline-block"></span>
          Rail
        </div>
        <div className="flex items-center gap-1">
          <span className="w-4 h-0.5 bg-amber-400 rounded inline-block"></span>
          Highway
        </div>
        <span className="text-slate-600">Toggle on map ↗</span>
      </div>
    </div>
  );
}
