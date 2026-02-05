import React from 'react';
import { useMetricsStore } from '../store/metricsStore';
import { MetricsCard } from './MetricsCard';
import { DataUsageChart } from './DataUsageChart';
import { LoadTimeChart } from './LoadTimeChart';
import { NetworkQualityPie } from './NetworkQualityPie';
import { LoadRatioGauge } from './LoadRatioGauge';
import { MemoryPressureAlert } from './MemoryPressureAlert';
import { AlertPanel } from './AlertPanel';
import { ConnectionStatus } from './ConnectionStatus';
import { formatBytes, formatTime, formatPercentage } from '../utils/formatters';
import { calculateTrend, checkSuccessCriteria } from '../utils/calculations';

export const Dashboard: React.FC = () => {
  const { currentMetrics, metricsHistory } = useMetricsStore();

  if (!currentMetrics) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Waiting for metrics...</h2>
          <p className="text-gray-500 mt-2">Make sure your mobile app is running and connected</p>
        </div>
      </div>
    );
  }

  const successCriteria = checkSuccessCriteria(currentMetrics);
  const allCriteriaMet = Object.values(successCriteria).every(v => v);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Performance Monitor</h1>
              <p className="text-sm text-gray-500 mt-1">Real-time lazy loading metrics</p>
            </div>
            <ConnectionStatus />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Success Banner */}
        {allCriteriaMet && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6 rounded-lg">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🎉</span>
              <div>
                <h3 className="text-lg font-semibold text-green-900">All Success Criteria Met!</h3>
                <p className="text-sm text-green-700">Your lazy loading implementation is performing excellently</p>
              </div>
            </div>
          </div>
        )}

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricsCard
            title="Data Reduction"
            value={formatPercentage(currentMetrics.reductionPercentage)}
            subtitle={`${formatBytes(currentMetrics.bytesSaved)} saved`}
            trend={calculateTrend(metricsHistory, 'reductionPercentage')}
            color="bg-green-500"
          />
          <MetricsCard
            title="Average Load Time"
            value={formatTime(currentMetrics.averageLoadTime)}
            subtitle={`P95: ${formatTime(currentMetrics.p95LoadTime)}`}
            trend={calculateTrend(metricsHistory, 'averageLoadTime')}
            color="bg-blue-500"
          />
          <MetricsCard
            title="Total Data Loaded"
            value={formatBytes(currentMetrics.totalBytesLoaded)}
            subtitle={`${currentMetrics.totalImagesLoaded} images`}
            color="bg-purple-500"
          />
          <MetricsCard
            title="Cache Hit Rate"
            value={formatPercentage(currentMetrics.cacheHitRate * 100)}
            subtitle="Efficiency"
            trend={calculateTrend(metricsHistory, 'cacheHitRate')}
            color="bg-orange-500"
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <DataUsageChart />
          <LoadTimeChart />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <LoadRatioGauge />
          <NetworkQualityPie />
          <MemoryPressureAlert />
        </div>

        {/* Alerts */}
        <AlertPanel />

        {/* Success Criteria Checklist */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Success Criteria</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <span className={`text-2xl ${successCriteria.dataReduction ? '✅' : '❌'}`}>
                {successCriteria.dataReduction ? '✅' : '❌'}
              </span>
              <div>
                <p className="font-medium">60-80% Data Reduction</p>
                <p className="text-sm text-gray-600">Current: {formatPercentage(currentMetrics.reductionPercentage)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`text-2xl ${successCriteria.loadRatio ? '✅' : '❌'}`}>
                {successCriteria.loadRatio ? '✅' : '❌'}
              </span>
              <div>
                <p className="font-medium">Load Ratio ≤ 1.2</p>
                <p className="text-sm text-gray-600">Current: {currentMetrics.loadRatio.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`text-2xl ${successCriteria.loadTime ? '✅' : '❌'}`}>
                {successCriteria.loadTime ? '✅' : '❌'}
              </span>
              <div>
                <p className="font-medium">Load Time &lt; 100ms</p>
                <p className="text-sm text-gray-600">Current: {formatTime(currentMetrics.averageLoadTime)}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`text-2xl ${successCriteria.memoryPressure ? '✅' : '❌'}`}>
                {successCriteria.memoryPressure ? '✅' : '❌'}
              </span>
              <div>
                <p className="font-medium">Memory Pressure Low/Medium</p>
                <p className="text-sm text-gray-600">Current: {currentMetrics.memoryPressure}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
