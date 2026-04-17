import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import MapInvalidator from './MapInvalidator.jsx';
import {
  LOCATIONS, MAP_CENTER, MAP_ZOOM,
  HARAMAIN_RAIL_COORDS, HIGHWAY_15_COORDS, RAIL_STATIONS,
  TRANSFER_ROUTES, POINTS_OF_INTEREST,
} from '../utils/constants.js';
import { getRoadCongestion, getTrainOccupancy } from '../utils/congestion.js';

// Fix Leaflet default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function createIcon(emoji, size = 30) {
  return L.divIcon({
    html: `<div style="font-size:${size}px;text-align:center;line-height:1;">${emoji}</div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

// Animated pulse icon for airports — rings radiate outward
// Uses inline styles + unique animation name to avoid Leaflet/CSS class issues
let pulseCounter = 0;
function createPulseIcon(color, speed) {
  const id = `fp${++pulseCounter}`;
  const speedMs = parseFloat(speed) * 1000;
  return L.divIcon({
    html: `
      <style>
        @keyframes ${id} {
          0% { transform: translate(-50%,-50%) scale(0.3); opacity: 0.9; }
          100% { transform: translate(-50%,-50%) scale(3); opacity: 0; }
        }
      </style>
      <div style="position:relative;width:60px;height:60px;">
        <div style="position:absolute;top:50%;left:50%;width:20px;height:20px;border-radius:50%;border:2px solid ${color};animation:${id} ${speedMs}ms ease-out infinite;"></div>
        <div style="position:absolute;top:50%;left:50%;width:20px;height:20px;border-radius:50%;border:2px solid ${color};animation:${id} ${speedMs}ms ease-out infinite;animation-delay:${Math.round(speedMs*0.33)}ms;"></div>
        <div style="position:absolute;top:50%;left:50%;width:20px;height:20px;border-radius:50%;border:2px solid ${color};animation:${id} ${speedMs}ms ease-out infinite;animation-delay:${Math.round(speedMs*0.66)}ms;"></div>
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:8px;height:8px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color};"></div>
      </div>
    `,
    className: '',
    iconSize: [60, 60],
    iconAnchor: [30, 30],
  });
}

const airportIcon = createIcon('✈️', 28);
const cityIcon = createIcon('🕌', 28);
const kaabahIcon = createIcon('🕋', 32);
const trainIcon = createIcon('🚉', 20);

const poiIconCache = {};
function getPoiIcon(emoji) {
  if (!poiIconCache[emoji]) {
    poiIconCache[emoji] = L.divIcon({
      html: `<div style="font-size:24px;text-align:center;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.5));">${emoji}</div>`,
      className: '',
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });
  }
  return poiIconCache[emoji];
}

function getIcon(key) {
  if (key === 'MAKKAH') return kaabahIcon;
  if (key === 'OEJN' || key === 'OEMA') return airportIcon;
  return cityIcon;
}

// Pulse speed based on flight count — more flights = faster pulses
function getPulseSpeed(flightCount) {
  if (flightCount >= 30) return '0.8s';
  if (flightCount >= 15) return '1.2s';
  if (flightCount >= 5) return '1.8s';
  return '2.5s';
}

// Tile layer configs
const TILE_LAYERS = {
  light: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org">OpenStreetMap</a>',
  },
  dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org">OSM</a> | <a href="https://carto.com">CARTO</a>',
  },
};

export default function CorridorMap({ alertLevel, flightData, weatherData, pressure }) {
  const corridorColor = alertLevel?.color || '#22c55e';
  const [showRail, setShowRail] = useState(true);
  const [showHighway, setShowHighway] = useState(true);
  const [showTransfers, setShowTransfers] = useState(true);
  const [showPOI, setShowPOI] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const tileLayer = darkMode ? TILE_LAYERS.dark : TILE_LAYERS.light;
  const jeddahPulseSpeed = getPulseSpeed(flightData?.jeddahCount || 0);
  const madinahPulseSpeed = getPulseSpeed(flightData?.madinahCount || 0);

  // Route congestion
  const roadCongestion = getRoadCongestion(pressure || 0);
  const trainOccupancy = getTrainOccupancy(flightData?.totalCount || 0);

  return (
    <div className={`relative h-full w-full ${darkMode ? 'dark-map-mode' : ''}`}>
      {/* Map layer controls */}
      <div className="absolute top-3 right-3 z-[1000] bg-dark-card/90 backdrop-blur border border-dark-border rounded-lg p-2.5 space-y-1.5">
        <div className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Map Layers</div>

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`w-full flex items-center gap-2 text-[11px] px-1.5 py-1 rounded transition-colors ${
            darkMode ? 'bg-indigo-900/40 text-indigo-300' : 'text-slate-300 hover:bg-slate-700/30'
          }`}
        >
          {darkMode ? '🌙' : '☀️'} {darkMode ? 'Dark Map' : 'Light Map'}
        </button>

        <div className="border-t border-slate-700 pt-1.5 mt-0.5"></div>

        <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300 hover:text-white">
          <input type="checkbox" checked={showRail} onChange={() => setShowRail(!showRail)} className="accent-cyan-400 w-3 h-3" />
          <span className="w-3 h-0.5 bg-cyan-400 rounded inline-block"></span>
          🚄 Haramain Rail
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300 hover:text-white">
          <input type="checkbox" checked={showHighway} onChange={() => setShowHighway(!showHighway)} className="accent-amber-400 w-3 h-3" />
          <span className="w-3 h-0.5 bg-amber-400 rounded inline-block"></span>
          🛣️ Highway 15
        </label>
        <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300 hover:text-white">
          <input type="checkbox" checked={showTransfers} onChange={() => setShowTransfers(!showTransfers)} className="accent-purple-400 w-3 h-3" />
          <span className="w-3 h-0.5 bg-purple-400 rounded inline-block"></span>
          🔄 Airport Transfers
        </label>
        <div className="border-t border-slate-700 pt-1.5 mt-1.5">
          <label className="flex items-center gap-2 cursor-pointer text-[11px] text-slate-300 hover:text-white">
            <input type="checkbox" checked={showPOI} onChange={() => setShowPOI(!showPOI)} className="accent-emerald-400 w-3 h-3" />
            📍 Places of Interest
          </label>
        </div>
      </div>

      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        scrollWheelZoom={true}
        zoomControl={true}
        style={{ height: '100%', width: '100%', background: darkMode ? '#0f172a' : '#e8e4d8' }}
      >
        <MapInvalidator />

        {/* Tile layer — switches between light and dark */}
        <TileLayer
          key={darkMode ? 'dark' : 'light'}
          attribution={tileLayer.attribution}
          url={tileLayer.url}
          maxZoom={19}
          keepBuffer={8}
        />

        {/* === Transport Routes === */}

        {showRail && (
          <>
            {/* Rail glow — tinted by occupancy */}
            <Polyline positions={HARAMAIN_RAIL_COORDS} pathOptions={{ color: trainOccupancy.color, weight: 12, opacity: 0.12 }} />
            {/* Rail line */}
            <Polyline positions={HARAMAIN_RAIL_COORDS} pathOptions={{ color: '#22d3ee', weight: 3, opacity: 0.85, dashArray: '8, 4' }} />
            {RAIL_STATIONS.map((station, i) => (
              <Marker key={`rail-${i}`} position={[station.lat, station.lng]} icon={trainIcon}>
                <Popup>
                  <div style={{ fontFamily: 'system-ui' }}>
                    <div style={{ color: '#1e293b', fontWeight: 600, fontSize: '12px' }}>🚉 {station.name}</div>
                    <div style={{ color: '#6b7280', fontSize: '11px', marginBottom: '6px' }}>Haramain High-Speed Railway</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 8px', background: '#f8fafc', borderRadius: '6px' }}>
                      <span>{trainOccupancy.icon}</span>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#334155' }}>Train Occupancy: {trainOccupancy.pct}%</div>
                        <div style={{ fontSize: '10px', color: '#64748b' }}>{trainOccupancy.label}</div>
                      </div>
                    </div>
                    <div style={{ width: '100%', height: '4px', background: '#e2e8f0', borderRadius: '2px', marginTop: '4px', overflow: 'hidden' }}>
                      <div style={{ width: `${trainOccupancy.pct}%`, height: '100%', background: trainOccupancy.color, borderRadius: '2px', transition: 'width 0.5s' }}></div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </>
        )}

        {showHighway && (
          <>
            {/* Highway glow — colored by congestion */}
            <Polyline positions={HIGHWAY_15_COORDS} pathOptions={{ color: roadCongestion.color, weight: roadCongestion.weight * 3, opacity: 0.15 }} />
            {/* Highway line — colored by congestion */}
            <Polyline positions={HIGHWAY_15_COORDS} pathOptions={{ color: roadCongestion.color, weight: roadCongestion.weight, opacity: 0.8 }} />
            {/* Congestion info popup at midpoint of highway */}
            <CircleMarker
              center={HIGHWAY_15_COORDS[Math.floor(HIGHWAY_15_COORDS.length / 2)]}
              radius={10}
              pathOptions={{ color: roadCongestion.color, fillColor: roadCongestion.color, fillOpacity: 0.3, weight: 2 }}
            >
              <Tooltip direction="top" className="custom-tooltip">
                <span style={{ fontSize: '10px' }}>{roadCongestion.icon} Highway 15: {roadCongestion.label}</span>
              </Tooltip>
              <Popup maxWidth={220}>
                <div style={{ fontFamily: 'system-ui' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#1e293b', marginBottom: '6px' }}>
                    🛣️ Highway 15 — Traffic Status
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 8px', background: '#f8fafc', borderRadius: '6px' }}>
                    <span style={{ fontSize: '18px' }}>{roadCongestion.icon}</span>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>{roadCongestion.label}</div>
                      <div style={{ fontSize: '10px', color: '#64748b' }}>
                        Congestion: {Math.round(roadCongestion.ratio * 100)}%
                      </div>
                    </div>
                  </div>
                  <div style={{ marginTop: '6px', fontSize: '10px', color: '#94a3b8' }}>
                    Based on corridor pressure ({pressure}/100). Haramain Expressway, Makkah–Madinah.
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          </>
        )}

        {/* === Airport Transfer Routes === */}
        {showTransfers && TRANSFER_ROUTES.map((route) => (
          <React.Fragment key={route.id}>
            <Polyline positions={route.coords} pathOptions={{ color: route.color, weight: 8, opacity: 0.15 }} />
            <Polyline positions={route.coords} pathOptions={{ color: route.color, weight: 3, opacity: 0.8, dashArray: '6, 6' }} />
            <CircleMarker
              center={route.coords[Math.floor(route.coords.length / 2)]}
              radius={8}
              pathOptions={{ color: route.color, fillColor: route.color, fillOpacity: 0.3, weight: 2 }}
            >
              <Tooltip direction="top" className="custom-tooltip">
                <span style={{ fontSize: '10px', color: '#c4b5fd' }}>Click for transfer options</span>
              </Tooltip>
              <Popup maxWidth={280}>
                <div style={{ fontFamily: 'system-ui', minWidth: '220px' }}>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: '#1e293b', marginBottom: '8px', borderBottom: '1px solid #e2e8f0', paddingBottom: '6px' }}>
                    {route.name}
                  </div>
                  {route.options.map((opt, i) => (
                    <div key={i} style={{ marginBottom: '8px', paddingBottom: '6px', borderBottom: i < route.options.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                      <div style={{ fontWeight: 600, fontSize: '12px', color: '#334155' }}>{opt.mode}</div>
                      <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: '#64748b', margin: '2px 0' }}>
                        <span>⏱ {opt.time}</span>
                        <span>💰 {opt.price}</span>
                      </div>
                      <div style={{ fontSize: '10px', color: '#94a3b8' }}>{opt.note}</div>
                    </div>
                  ))}
                </div>
              </Popup>
            </CircleMarker>
          </React.Fragment>
        ))}

        {/* === Points of Interest with Google Maps links === */}
        {showPOI && POINTS_OF_INTEREST.map((poi, i) => (
          <Marker key={`poi-${i}`} position={[poi.lat, poi.lng]} icon={getPoiIcon(poi.emoji)}>
            <Tooltip direction="top" offset={[0, -8]} className="custom-tooltip">
              <span style={{ fontSize: '11px', fontWeight: 600 }}>{poi.name}</span>
            </Tooltip>
            <Popup maxWidth={240}>
              <div style={{ fontFamily: 'system-ui' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: '#1e293b', marginBottom: '4px' }}>
                  {poi.emoji} {poi.name}
                </div>
                <div style={{
                  display: 'inline-block', fontSize: '9px', padding: '1px 6px',
                  background: poi.category === 'holy' ? '#dcfce7' : poi.category === 'historical' ? '#fef3c7' : poi.category === 'leisure' ? '#dbeafe' : '#f1f5f9',
                  color: poi.category === 'holy' ? '#166534' : poi.category === 'historical' ? '#92400e' : poi.category === 'leisure' ? '#1e40af' : '#475569',
                  borderRadius: '8px', fontWeight: 600, textTransform: 'uppercase', marginBottom: '6px'
                }}>
                  {poi.category}
                </div>
                <div style={{ fontSize: '11px', color: '#475569', lineHeight: '1.5' }}>{poi.description}</div>
                <div style={{ marginTop: '8px', paddingTop: '6px', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '10px', color: '#94a3b8' }}>📍 {poi.city}</span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${poi.lat},${poi.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '10px', color: '#3b82f6', textDecoration: 'none',
                      fontWeight: 600, padding: '2px 8px', border: '1px solid #bfdbfe',
                      borderRadius: '4px', background: '#eff6ff',
                    }}
                  >
                    View on Maps ↗
                  </a>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* === Corridor pressure overlay === */}
        <Polyline positions={HIGHWAY_15_COORDS} pathOptions={{ color: corridorColor, weight: 18, opacity: 0.1 }} />

        {/* === Animated flight pulse markers at airports === */}
        {['OEJN', 'OEMA'].map((key) => {
          const speed = key === 'OEJN' ? jeddahPulseSpeed : madinahPulseSpeed;
          return (
            <Marker
              key={`flight-pulse-${key}`}
              position={[LOCATIONS[key].lat, LOCATIONS[key].lng]}
              icon={createPulseIcon(corridorColor, speed)}
              interactive={false}
            />
          );
        })}

        {/* === Main location markers (on top) === */}
        {Object.entries(LOCATIONS).map(([key, loc]) => (
          <Marker key={key} position={[loc.lat, loc.lng]} icon={getIcon(key)}>
            <Tooltip permanent direction="bottom" offset={[0, 12]} className="custom-tooltip">
              <span style={{ fontWeight: 600, fontSize: '11px' }}>{loc.name.split('(')[0].trim()}</span>
              {loc.type === 'airport' && flightData && (
                <span style={{ display: 'block', fontSize: '10px', color: '#6b7280' }}>
                  {key === 'OEJN' ? `${flightData.jeddahCount} arrivals` : `${flightData.madinahCount} arrivals`}
                </span>
              )}
              {loc.type === 'city' && weatherData?.weather && (
                <span style={{ display: 'block', fontSize: '10px', color: '#6b7280' }}>
                  {weatherData.weather[key.toLowerCase()]?.temp ? `${weatherData.weather[key.toLowerCase()].temp}°C` : ''}
                </span>
              )}
            </Tooltip>
            <Popup>
              <div style={{ color: '#1e293b', fontWeight: 600 }}>{loc.name}</div>
              {loc.type === 'airport' && flightData && (
                <div style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>
                  {key === 'OEJN' ? `${flightData.jeddahCount} flights in last 2h` : `${flightData.madinahCount} flights in last 2h`}
                </div>
              )}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
