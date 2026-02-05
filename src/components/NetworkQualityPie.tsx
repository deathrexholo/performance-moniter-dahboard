import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useMetricsStore } from '../store/metricsStore';
import { getNetworkQualityColor } from '../utils/formatters';

export const NetworkQualityPie: React.FC = () => {
  const { metricsHistory } = useMetricsStore();

  const qualityCounts = metricsHistory.reduce((acc, m) => {
    acc[m.networkQuality] = (acc[m.networkQuality] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const data = Object.entries(qualityCounts).map(([name, value]) => ({
    name: name.toUpperCase(),
    value,
    color: getNetworkQualityColor(name)
  }));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Network Quality Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
