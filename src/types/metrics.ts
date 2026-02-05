export interface PerformanceMetrics {
  timestamp: number;
  sessionId: string;
  
  // Data Usage
  totalBytesLoaded: number;
  bytesSaved: number;
  reductionPercentage: number;
  
  // Load Performance
  averageLoadTime: number;
  p50LoadTime: number;
  p95LoadTime: number;
  p99LoadTime: number;
  
  // Load Efficiency
  loadRatio: number;
  imagesInViewport: number;
  imagesPreloaded: number;
  cacheHitRate: number;
  
  // Network Quality
  networkQuality: 'wifi' | '4g' | '3g' | '2g' | 'unknown';
  
  // Memory
  memoryPressure: 'low' | 'medium' | 'high' | 'critical';
  concurrentLoads: number;
  queueDepth: number;
  
  // Counts
  totalImagesLoaded: number;
  totalImagesRendered: number;
}

export interface MetricsSnapshot extends PerformanceMetrics {
  id: string;
}

export interface SessionData {
  sessionId: string;
  startTime: number;
  endTime?: number;
  metrics: MetricsSnapshot[];
  deviceInfo?: {
    platform: string;
    os: string;
    appVersion: string;
  };
}

export interface AlertConfig {
  memoryPressureThreshold: 'medium' | 'high' | 'critical';
  loadRatioThreshold: number;
  dataUsageThreshold: number;
  loadTimeThreshold: number;
}

export interface Alert {
  id: string;
  type: 'memory' | 'performance' | 'data' | 'success';
  severity: 'info' | 'warning' | 'error';
  message: string;
  timestamp: number;
  acknowledged: boolean;
}
