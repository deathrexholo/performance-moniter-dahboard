import { MetricsSnapshot } from '../types/metrics';

export const calculateAverage = (values: number[]): number => {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
};

export const calculatePercentile = (values: number[], percentile: number): number => {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil((percentile / 100) * sorted.length) - 1;
  return sorted[index];
};

export const calculateTrend = (history: MetricsSnapshot[], key: keyof MetricsSnapshot): number => {
  if (history.length < 2) return 0;
  const recent = history.slice(-10);
  const values = recent.map(m => m[key] as number);
  const firstHalf = values.slice(0, Math.floor(values.length / 2));
  const secondHalf = values.slice(Math.floor(values.length / 2));
  
  const firstAvg = calculateAverage(firstHalf);
  const secondAvg = calculateAverage(secondHalf);
  
  if (firstAvg === 0) return 0;
  return ((secondAvg - firstAvg) / firstAvg) * 100;
};

export const checkSuccessCriteria = (metrics: MetricsSnapshot) => {
  return {
    dataReduction: metrics.reductionPercentage >= 60 && metrics.reductionPercentage <= 80,
    loadRatio: metrics.loadRatio >= 0.6 && metrics.loadRatio <= 1.2,
    loadTime: metrics.averageLoadTime < 100,
    memoryPressure: metrics.memoryPressure === 'low' || metrics.memoryPressure === 'medium'
  };
};
