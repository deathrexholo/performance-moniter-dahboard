import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMetricsStore } from '../store/metricsStore';
import { formatBytes, formatTimestamp } from '../utils/formatters';

export const DataUsageChart: React.FC = () => {
  const { metricsHistory } = useMetricsStore();

  const data = metricsHistory.slice(-20).map(m => ({
    time: formatTimestamp(m.timestamp),
    loaded: m.totalBytesLoaded / 1024 / 1024, // Convert to MB
    saved: m.bytesSaved / 1024 / 1024
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Usage Over Time</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: 'MB', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={(value: number) => `${value.toFixed(2)} MB`} />
          <Legend />
          <Line type="monotone" dataKey="loaded" stroke="#3b82f6" name="Loaded" strokeWidth={2} />
          <Line type="monotone" dataKey="saved" stroke="#10b981" name="Saved" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
