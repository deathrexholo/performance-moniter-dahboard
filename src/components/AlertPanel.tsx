import React from 'react';
import { useMetricsStore } from '../store/metricsStore';
import { formatTimestamp } from '../utils/formatters';

export const AlertPanel: React.FC = () => {
  const { alerts, acknowledgeAlert } = useMetricsStore();
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged).slice(0, 5);

  if (unacknowledgedAlerts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Alerts</h3>
        <p className="text-gray-500 text-center py-4">No active alerts</p>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'error': return 'bg-red-50 border-red-500 text-red-900';
      case 'warning': return 'bg-orange-50 border-orange-500 text-orange-900';
      case 'info': return 'bg-blue-50 border-blue-500 text-blue-900';
      default: return 'bg-gray-50 border-gray-500 text-gray-900';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Alerts</h3>
      <div className="space-y-3">
        {unacknowledgedAlerts.map(alert => (
          <div
            key={alert.id}
            className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-medium">{alert.message}</p>
                <p className="text-xs mt-1 opacity-75">{formatTimestamp(alert.timestamp)}</p>
              </div>
              <button
                onClick={() => acknowledgeAlert(alert.id)}
                className="ml-4 text-sm px-3 py-1 rounded bg-white hover:bg-gray-100 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
