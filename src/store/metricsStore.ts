import { create } from 'zustand';
import { PerformanceMetrics, MetricsSnapshot, SessionData, Alert } from '../types/metrics';

interface MetricsStore {
  currentMetrics: PerformanceMetrics | null;
  metricsHistory: MetricsSnapshot[];
  sessions: SessionData[];
  alerts: Alert[];
  isConnected: boolean;
  
  setCurrentMetrics: (metrics: PerformanceMetrics) => void;
  addMetricsSnapshot: (snapshot: MetricsSnapshot) => void;
  addSession: (session: SessionData) => void;
  addAlert: (alert: Alert) => void;
  acknowledgeAlert: (alertId: string) => void;
  setConnected: (connected: boolean) => void;
  clearHistory: () => void;
}

export const useMetricsStore = create<MetricsStore>((set) => ({
  currentMetrics: null,
  metricsHistory: [],
  sessions: [],
  alerts: [],
  isConnected: false,
  
  setCurrentMetrics: (metrics) => set({ currentMetrics: metrics }),
  
  addMetricsSnapshot: (snapshot) => set((state) => ({
    metricsHistory: [...state.metricsHistory, snapshot].slice(-100) // Keep last 100
  })),
  
  addSession: (session) => set((state) => ({
    sessions: [...state.sessions, session]
  })),
  
  addAlert: (alert) => set((state) => ({
    alerts: [alert, ...state.alerts].slice(0, 50) // Keep last 50
  })),
  
  acknowledgeAlert: (alertId) => set((state) => ({
    alerts: state.alerts.map(alert =>
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    )
  })),
  
  setConnected: (connected) => set({ isConnected: connected }),
  
  clearHistory: () => set({ metricsHistory: [], alerts: [] })
}));
