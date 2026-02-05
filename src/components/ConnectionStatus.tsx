import React from 'react';
import { useMetricsStore } from '../store/metricsStore';

export const ConnectionStatus: React.FC = () => {
  const { isConnected, currentMetrics } = useMetricsStore();

  return (
    <div className="flex items-center space-x-4">
      <div className="flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
        <span className="text-sm font-medium text-gray-700">
          {isConnected ? 'Connected' : 'Disconnected'}
        </span>
      </div>
      {currentMetrics && (
        <div className="text-sm text-gray-600">
          Session: <span className="font-mono">{currentMetrics.sessionId.slice(0, 8)}</span>
        </div>
      )}
    </div>
  );
};
