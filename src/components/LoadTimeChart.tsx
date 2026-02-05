import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMetricsStore } from '../store/metricsStore';
import { formatTimestamp } from '../utils/formatters';

export const LoadTimeChart: React.FC = () => {
  const { metricsHistory } = useMetricsStore();

  const data = metricsHistory.slice(-15).map(m => ({
    time: formatTimestamp(m.timestamp),
    avg: m.averageLoadTime,
    p95: m.p95LoadTime,
    p99: m.p99LoadTime
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Load Time Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis label={{ value: 'ms', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={(value: number) => `${value.toFixed(0)}ms`} />
          <Legend />
          <Bar dataKey="avg" fill="#3b82f6" name="Average" />
          <Bar dataKey="p95" fill="#f59e0b" name="P95" />
          <Bar dataKey="p99" fill="#ef4444" name="P99" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
