import { useEffect } from 'react';
import { websocketService } from '../services/websocket';
import { useMetricsStore } from '../store/metricsStore';
import { PerformanceMetrics } from '../types/metrics';

export const useWebSocket = (url: string) => {
  const { setCurrentMetrics, addMetricsSnapshot, setConnected } = useMetricsStore();

  useEffect(() => {
    const handleMetrics = (metrics: PerformanceMetrics) => {
      setCurrentMetrics(metrics);
      addMetricsSnapshot({
        ...metrics,
        id: `${metrics.sessionId}-${metrics.timestamp}`
      });
    };

    const handleConnect = () => {
      setConnected(true);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    websocketService.connect(url, handleMetrics, handleConnect, handleDisconnect);

    return () => {
      websocketService.disconnect();
    };
  }, [url, setCurrentMetrics, addMetricsSnapshot, setConnected]);
};
