import React, { useState, useMemo } from 'react';
import CorridorMap from './components/CorridorMap.jsx';
import AlertBanner from './components/AlertBanner.jsx';
import PressureGauge from './components/PressureGauge.jsx';
import FlightPanel from './components/FlightPanel.jsx';
import WeatherPanel from './components/WeatherPanel.jsx';
import GovernmentAlerts from './components/GovernmentAlerts.jsx';
import DemoControls from './components/DemoControls.jsx';
import TransportPanel from './components/TransportPanel.jsx';
import TravelTimePanel from './components/TravelTimePanel.jsx';
import PrayerTimeWidget from './components/PrayerTimeWidget.jsx';
import useFlightData from './hooks/useFlightData.js';
import useWeatherData from './hooks/useWeatherData.js';
import { computeFullPressure } from './utils/pressureEngine.js';
import { DUST_STORM_CODE } from './utils/constants.js';

export default function App() {
  // Demo mode state
  const [demoMode, setDemoMode] = useState(false);
  const [overrides, setOverrides] = useState({
    flightCount: null,
    temp: null,
    dustStorm: false,
  });

  // Data hooks — pass overrides when demo mode is active
  const flightData = useFlightData(demoMode ? overrides.flightCount : null);
  const weatherData = useWeatherData(
    demoMode ? { temp: overrides.temp, weatherCode: overrides.dustStorm ? DUST_STORM_CODE : 800 } : null
  );

  // Compute pressure from current data
  const pressure = useMemo(() => {
    const flightCount = demoMode && overrides.flightCount !== null
      ? overrides.flightCount
      : flightData.totalCount;

    const tempC = demoMode && overrides.temp !== null
      ? overrides.temp
      : weatherData.worstTemp;

    const weatherCode = demoMode && overrides.dustStorm
      ? DUST_STORM_CODE
      : weatherData.worstCode;

    return computeFullPressure({ flightCount, tempC, weatherCode });
  }, [flightData.totalCount, weatherData.worstTemp, weatherData.worstCode, demoMode, overrides]);

  return (
    <div className="h-screen flex flex-col bg-dark-bg overflow-hidden">
      {/* Top alert banner */}
      <AlertBanner alertLevel={pressure.alertLevel} pressure={pressure.corridorPressure} />

      {/* Header */}
      <div className="px-4 py-2 flex items-center justify-between border-b border-dark-border">
        <div className="flex items-center gap-3">
          <span className="text-xl">🕋</span>
          <div>
            <h1 className="text-base font-bold text-white leading-tight">Pilgrimage Corridor Watch</h1>
            <p className="text-[10px] text-slate-500">Makkah–Madinah real-time pressure monitoring</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <PrayerTimeWidget />
          <div className="flex items-center gap-2 text-[10px] text-slate-500">
            <span>
              {flightData.isLive && weatherData.isLive ? '🟢 Live' :
               flightData.isLive || weatherData.isLive ? '🟡 Partial' :
               '🔴 Cached'}
            </span>
          </div>
        </div>
      </div>

      {/* Main content: map + sidebar */}
      <div className="flex-1 flex overflow-hidden">
        {/* Map — takes most of the space */}
        <div className="flex-1 relative">
          <CorridorMap alertLevel={pressure.alertLevel} flightData={flightData} weatherData={weatherData} pressure={pressure.corridorPressure} />
        </div>

        {/* Right sidebar */}
        <div className="w-[320px] border-l border-dark-border overflow-y-auto sidebar-scroll p-3 space-y-3">
          <PressureGauge
            pressure={pressure.corridorPressure}
            alertLevel={pressure.alertLevel}
            flightScore={pressure.flightScore}
            weatherScore={pressure.weatherScore}
            flightCount={flightData.totalCount}
            worstTemp={weatherData.worstTemp}
            isDustStorm={weatherData.worstCode === DUST_STORM_CODE}
          />
          <FlightPanel flightData={flightData} />
          <WeatherPanel weatherData={weatherData} />
          <TravelTimePanel pressure={pressure.corridorPressure} totalFlights={flightData.totalCount} />
          <TransportPanel />
          <GovernmentAlerts />
          <DemoControls
            overrides={overrides}
            setOverrides={setOverrides}
            demoMode={demoMode}
            setDemoMode={setDemoMode}
          />
        </div>
      </div>
    </div>
  );
}
