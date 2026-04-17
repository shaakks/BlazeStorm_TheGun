import React, { useState, useEffect } from 'react';
import { PRAYER_TIMES_APPROX } from '../utils/constants.js';

function getSaudiTime() {
  // Saudi Arabia is UTC+3 (AST), no DST
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 3 * 3600000);
}

function getMinutesSinceMidnight(date) {
  return date.getHours() * 60 + date.getMinutes();
}

function formatTime(hour, minute) {
  const h = hour % 12 || 12;
  const ampm = hour < 12 ? 'AM' : 'PM';
  return `${h}:${String(minute).padStart(2, '0')} ${ampm}`;
}

function getNextPrayer(saudiTime) {
  const nowMin = getMinutesSinceMidnight(saudiTime);
  const prayers = Object.entries(PRAYER_TIMES_APPROX);

  for (const [name, { hour, minute }] of prayers) {
    const prayerMin = hour * 60 + minute;
    if (prayerMin > nowMin) {
      const diffMin = prayerMin - nowMin;
      const hours = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const countdown = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
      return { name, hour, minute, countdown };
    }
  }

  // Past Isha — next prayer is tomorrow's Fajr
  const fajr = PRAYER_TIMES_APPROX.Fajr;
  const fajrMin = fajr.hour * 60 + fajr.minute;
  const diffMin = (1440 - nowMin) + fajrMin;
  const hours = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return { name: 'Fajr', hour: fajr.hour, minute: fajr.minute, countdown: `${hours}h ${mins}m` };
}

const PRAYER_EMOJIS = {
  Fajr: '🌅',
  Sunrise: '☀️',
  Dhuhr: '🕐',
  Asr: '🌤️',
  Maghrib: '🌇',
  Isha: '🌙',
};

export default function PrayerTimeWidget() {
  const [saudiTime, setSaudiTime] = useState(getSaudiTime());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setSaudiTime(getSaudiTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  const next = getNextPrayer(saudiTime);
  const timeStr = saudiTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <div className="relative">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-[11px] bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 rounded-lg px-2.5 py-1.5 transition-colors"
      >
        <span className="text-slate-400">🕌 Makkah</span>
        <span className="text-white font-semibold">{timeStr}</span>
        <span className="text-slate-500">|</span>
        <span className="text-slate-400">{PRAYER_EMOJIS[next.name]}</span>
        <span className="text-emerald-400 font-semibold">{next.name}</span>
        <span className="text-slate-500">in {next.countdown}</span>
      </button>

      {/* Expanded prayer timetable dropdown */}
      {expanded && (
        <div className="absolute top-full right-0 mt-1 z-50 bg-dark-card border border-dark-border rounded-lg shadow-xl p-3 min-w-[200px]">
          <div className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-2">
            Prayer Times — Makkah (approx.)
          </div>
          <div className="space-y-1.5">
            {Object.entries(PRAYER_TIMES_APPROX).map(([name, { hour, minute }]) => {
              const isNext = name === next.name;
              return (
                <div
                  key={name}
                  className={`flex items-center justify-between text-xs px-2 py-1 rounded ${
                    isNext ? 'bg-emerald-900/30 border border-emerald-800' : ''
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{PRAYER_EMOJIS[name]}</span>
                    <span className={isNext ? 'text-emerald-300 font-semibold' : 'text-slate-300'}>{name}</span>
                  </div>
                  <span className={isNext ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
                    {formatTime(hour, minute)}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-2 pt-2 border-t border-slate-700 text-[9px] text-slate-600 text-center">
            Approximate times for mid-April · Makkah, Saudi Arabia
          </div>
        </div>
      )}
    </div>
  );
}
