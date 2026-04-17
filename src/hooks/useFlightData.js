import { useState, useEffect, useCallback } from 'react';
import { OPENSKY_BASE_URL } from '../utils/constants.js';
import { mockJeddahFlights, mockMadinahFlights } from '../data/mockFlights.js';

/**
 * Fetches flight arrival data from OpenSky Network.
 * Falls back to mock data if the API is unavailable or rate-limited.
 *
 * @param {number|null} overrideCount — if set (from demo slider), skip API and use this count
 * @returns {{ jeddahFlights, madinahFlights, jeddahCount, madinahCount, totalCount, isLive, loading, error }}
 */
export default function useFlightData(overrideCount = null) {
  const [data, setData] = useState({
    jeddahFlights: mockJeddahFlights,
    madinahFlights: mockMadinahFlights,
    jeddahCount: mockJeddahFlights.length,
    madinahCount: mockMadinahFlights.length,
    totalCount: mockJeddahFlights.length + mockMadinahFlights.length,
    isLive: false,
    loading: false,
    error: null,
  });

  const fetchFlights = useCallback(async () => {
    // If demo override is active, skip API
    if (overrideCount !== null) return;

    setData((prev) => ({ ...prev, loading: true }));

    const now = Math.floor(Date.now() / 1000);
    const twoHoursAgo = now - 7200;

    try {
      const [jeddahRes, madinahRes] = await Promise.allSettled([
        fetch(`${OPENSKY_BASE_URL}?airport=OEJN&begin=${twoHoursAgo}&end=${now}`),
        fetch(`${OPENSKY_BASE_URL}?airport=OEMA&begin=${twoHoursAgo}&end=${now}`),
      ]);

      const jeddahOk = jeddahRes.status === 'fulfilled' && jeddahRes.value.ok;
      const madinahOk = madinahRes.status === 'fulfilled' && madinahRes.value.ok;

      if (!jeddahOk && !madinahOk) throw new Error('Both airport APIs failed');

      const jeddahFlights = jeddahOk ? await jeddahRes.value.json() : mockJeddahFlights;
      const madinahFlights = madinahOk ? await madinahRes.value.json() : mockMadinahFlights;

      // OpenSky returns arrays of flight objects
      const jCount = Array.isArray(jeddahFlights) ? jeddahFlights.length : 0;
      const mCount = Array.isArray(madinahFlights) ? madinahFlights.length : 0;

      setData({
        jeddahFlights: Array.isArray(jeddahFlights) ? jeddahFlights : mockJeddahFlights,
        madinahFlights: Array.isArray(madinahFlights) ? madinahFlights : mockMadinahFlights,
        jeddahCount: jCount,
        madinahCount: mCount,
        totalCount: jCount + mCount,
        isLive: true,
        loading: false,
        error: null,
      });
    } catch (err) {
      // Fallback to mock data — demo must always work
      console.warn('OpenSky API unavailable, using mock data:', err.message);
      setData({
        jeddahFlights: mockJeddahFlights,
        madinahFlights: mockMadinahFlights,
        jeddahCount: mockJeddahFlights.length,
        madinahCount: mockMadinahFlights.length,
        totalCount: mockJeddahFlights.length + mockMadinahFlights.length,
        isLive: false,
        loading: false,
        error: err.message,
      });
    }
  }, [overrideCount]);

  // Apply demo override
  useEffect(() => {
    if (overrideCount !== null) {
      // Distribute override count ~70/30 between Jeddah and Madinah
      const jCount = Math.round(overrideCount * 0.7);
      const mCount = overrideCount - jCount;
      setData((prev) => ({
        ...prev,
        jeddahCount: jCount,
        madinahCount: mCount,
        totalCount: overrideCount,
        isLive: false,
      }));
    }
  }, [overrideCount]);

  // Initial fetch + poll every 2 minutes
  useEffect(() => {
    fetchFlights();
    const interval = setInterval(fetchFlights, 120000);
    return () => clearInterval(interval);
  }, [fetchFlights]);

  return data;
}
