import React from 'react';
import alertsData from '../data/alerts.json';

const SEVERITY_STYLES = {
  critical: { bg: 'bg-red-900/40', border: 'border-red-700', badge: 'bg-red-600', icon: '🚨' },
  high: { bg: 'bg-orange-900/30', border: 'border-orange-700', badge: 'bg-orange-600', icon: '⚠️' },
  medium: { bg: 'bg-yellow-900/30', border: 'border-yellow-700', badge: 'bg-yellow-600', icon: '📢' },
  low: { bg: 'bg-slate-800/50', border: 'border-slate-600', badge: 'bg-slate-600', icon: 'ℹ️' },
};

function timeAgo(timestamp) {
  const now = new Date();
  const then = new Date(timestamp);
  const diffMs = now - then;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  return `${Math.floor(diffHr / 24)}d ago`;
}

export default function GovernmentAlerts() {
  // Sort by severity (critical first) then recency
  const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };
  const sorted = [...alertsData].sort((a, b) => {
    const sevDiff = (severityOrder[a.severity] || 3) - (severityOrder[b.severity] || 3);
    if (sevDiff !== 0) return sevDiff;
    return new Date(b.timestamp) - new Date(a.timestamp);
  });

  return (
    <div className="bg-dark-card border border-dark-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          🏛️ Official Alerts
        </h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-400">
          {sorted.length} active
        </span>
      </div>

      <div className="space-y-2 max-h-[280px] overflow-y-auto sidebar-scroll">
        {sorted.map((alert) => {
          const style = SEVERITY_STYLES[alert.severity] || SEVERITY_STYLES.low;
          return (
            <div
              key={alert.id}
              className={`${style.bg} border ${style.border} rounded p-2.5`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{style.icon}</span>
                  <span className="text-xs font-semibold text-slate-200 leading-tight">
                    {alert.title}
                  </span>
                </div>
                <span className={`${style.badge} text-[9px] text-white px-1.5 py-0.5 rounded-full font-bold uppercase shrink-0`}>
                  {alert.severity}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-1.5">
                {alert.description}
              </p>
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>{alert.source}</span>
                <span>{timeAgo(alert.timestamp)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
