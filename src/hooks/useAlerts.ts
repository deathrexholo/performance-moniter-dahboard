import { useEffect } from 'react';
import { useMetricsStore } from '../store/metricsStore';
import { Alert, AlertConfig } from '../types/metrics';

const defaultConfig: AlertConfig = {
  memoryPressureThreshold: 'high',
  loadRatioThreshold: 1.5,
  dataUsageThreshold: 50,
  loadTimeThreshold: 200
};

export const useAlerts = (config: AlertConfig = defaultConfig) => {
  const { currentMetrics, addAlert } = useMetricsStore();

  useEffect(() => {
    if (!currentMetrics) return;

    const alerts: Alert[] = [];

    // Memory pressure alert
    if (currentMetrics.memoryPressure === 'high' || currentMetrics.memoryPressure === 'critical') {
      alerts.push({
        id: `memory-${Date.now()}`,
        type: 'memory',
        severity: currentMetrics.memoryPressure === 'critical' ? 'error' : 'warning',
        message: `Memory pressure is ${currentMetrics.memoryPressure}`,
        timestamp: Date.now(),
        acknowledged: false
      });
    }

    // Load ratio alert
    if (currentMetrics.loadRatio > config.loadRatioThreshold) {
      alerts.push({
        id: `ratio-${Date.now()}`,
        type: 'performance',
        severity: 'warning',
        message: `Load ratio is high: ${currentMetrics.loadRatio.toFixed(2)}`,
        timestamp: Date.now(),
        acknowledged: false
      });
    }

    // Data reduction alert
    if (currentMetrics.reductionPercentage < config.dataUsageThreshold) {
      alerts.push({
        id: `data-${Date.now()}`,
        type: 'data',
        severity: 'warning',
        message: `Data reduction below target: ${currentMetrics.reductionPercentage.toFixed(1)}%`,
        timestamp: Date.now(),
        acknowledged: false
      });
    }

    // Load time alert
    if (currentMetrics.averageLoadTime > config.loadTimeThreshold) {
      alerts.push({
        id: `loadtime-${Date.now()}`,
        type: 'performance',
        severity: 'warning',
        message: `Average load time is high: ${currentMetrics.averageLoadTime.toFixed(0)}ms`,
        timestamp: Date.now(),
        acknowledged: false
      });
    }

    // Success criteria met
    if (
      currentMetrics.reductionPercentage >= 60 &&
      currentMetrics.reductionPercentage <= 80 &&
      currentMetrics.loadRatio <= 1.2 &&
      currentMetrics.averageLoadTime < 100
    ) {
      alerts.push({
        id: `success-${Date.now()}`,
        type: 'success',
        severity: 'info',
        message: 'All success criteria met! 🎉',
        timestamp: Date.now(),
        acknowledged: false
      });
    }

    alerts.forEach(alert => addAlert(alert));
  }, [currentMetrics, config, addAlert]);
};
