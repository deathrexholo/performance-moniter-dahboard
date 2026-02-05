import React from 'react';
import { useMetricsStore } from '../store/metricsStore';
import { getMemoryPressureColor } from '../utils/formatters';

export const MemoryPressureAlert: React.FC = () => {
  const { currentMetrics } = useMetricsStore();
  
  if (!currentMetrics) return null;

  const pressure = currentMetrics.memoryPressure;
  const color = getMemoryPressureColor(pressure);
  const bgColor = pressure === 'critical' ? 'bg-red-50' : pressure === 'high' ? 'bg-orange-50' : 'bg-green-50';

  return (
    <div className={`${bgColor} rounded-lg shadow-md p-6 border-l-4`} style={{ borderColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Memory Pressure</h3>
          <p className="text-3xl font-bold mt-2" style={{ color }}>
            {pressure.toUpperCase()}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Concurrent Loads</p>
          <p className="text-2xl font-bold text-gray-900">{currentMetrics.concurrentLoads}</p>
          <p className="text-sm text-gray-600 mt-2">Queue Depth</p>
          <p className="text-xl font-bold text-gray-900">{currentMetrics.queueDepth}</p>
        </div>
      </div>
    </div>
  );
};
