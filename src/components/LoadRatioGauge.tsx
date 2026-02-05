import React from 'react';
import { useMetricsStore } from '../store/metricsStore';

export const LoadRatioGauge: React.FC = () => {
  const { currentMetrics } = useMetricsStore();
  
  if (!currentMetrics) return null;

  const ratio = currentMetrics.loadRatio;
  const percentage = Math.min((ratio / 1.5) * 100, 100);
  const color = ratio <= 1.0 ? '#10b981' : ratio <= 1.2 ? '#f59e0b' : '#ef4444';

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Load Ratio</h3>
      <div className="flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="transform -rotate-90 w-48 h-48">
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke="#e5e7eb"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              stroke={color}
              strokeWidth="12"
              fill="none"
              strokeDasharray={`${(percentage / 100) * 502.4} 502.4`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold" style={{ color }}>{ratio.toFixed(2)}</span>
            <span className="text-sm text-gray-500">Loaded/Rendered</span>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Target: ≤ 1.2 | Current: {ratio.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {currentMetrics.totalImagesLoaded} loaded / {currentMetrics.totalImagesRendered} rendered
          </p>
        </div>
      </div>
    </div>
  );
};
