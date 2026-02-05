# Performance Dashboard - Complete Setup Guide

## Overview

This guide will walk you through setting up the complete performance monitoring system:
1. Dashboard (React web app)
2. WebSocket Server (Node.js)
3. Mobile App Integration

## Prerequisites

- Node.js 18+ installed
- npm or yarn
- Your mobile app running

## Step 1: Install Dashboard Dependencies

```bash
cd performance-dashboard
npm install
```

## Step 2: Install Server Dependencies

```bash
cd server
npm install
cd ..
```

## Step 3: Configure Environment

Create `.env` file in the dashboard root:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_WEBSOCKET_URL=http://localhost:3000
```

## Step 4: Start the Server

In one terminal:

```bash
cd server
npm start
```

You should see:
```
🚀 Performance Dashboard Server running on port 3000
📊 Dashboard WebSocket: ws://localhost:3000
📡 Metrics API: http://localhost:3000/api/metrics
```

## Step 5: Start the Dashboard

In another terminal:

```bash
npm run dev
```

The dashboard will open at `http://localhost:3001`

## Step 6: Test with Mock Data

In a third terminal:

```bash
cd server
node mock-data.js
```

You should now see live metrics updating on the dashboard! 🎉

## Step 7: Integrate with Your Mobile App

Add this code to your mobile app to send real metrics:

### Create Metrics Service

```typescript
// services/performanceMetrics.ts
import { PerformanceMetrics } from '../types/metrics';

const METRICS_API_URL = 'http://your-server-url:3000/api/metrics';

export class PerformanceMetricsService {
  private sessionId: string;
  private metricsQueue: PerformanceMetrics[] = [];
  private sendInterval: NodeJS.Timeout | null = null;

  constructor() {
    this.sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  start() {
    // Send metrics every 5 seconds
    this.sendInterval = setInterval(() => {
      this.sendMetrics();
    }, 5000);
  }

  stop() {
    if (this.sendInterval) {
      clearInterval(this.sendInterval);
      this.sendInterval = null;
    }
  }

  async sendMetrics() {
    const metrics = this.collectMetrics();
    
    try {
      await fetch(METRICS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(metrics)
      });
    } catch (error) {
      console.error('Failed to send metrics:', error);
      // Queue for retry
      this.metricsQueue.push(metrics);
    }
  }

  private collectMetrics(): PerformanceMetrics {
    // Collect from your existing performance monitoring
    const imageMetrics = this.getImageMetrics();
    const networkMetrics = this.getNetworkMetrics();
    const memoryMetrics = this.getMemoryMetrics();

    return {
      timestamp: Date.now(),
      sessionId: this.sessionId,
      ...imageMetrics,
      ...networkMetrics,
      ...memoryMetrics
    };
  }

  private getImageMetrics() {
    // Get from your LazyImage components or performance store
    return {
      totalBytesLoaded: 0,
      bytesSaved: 0,
      reductionPercentage: 0,
      averageLoadTime: 0,
      p50LoadTime: 0,
      p95LoadTime: 0,
      p99LoadTime: 0,
      loadRatio: 0,
      imagesInViewport: 0,
      imagesPreloaded: 0,
      cacheHitRate: 0,
      totalImagesLoaded: 0,
      totalImagesRendered: 0
    };
  }

  private getNetworkMetrics() {
    // Get from NetInfo or similar
    return {
      networkQuality: 'wifi' as const
    };
  }

  private getMemoryMetrics() {
    // Get from your memory monitoring
    return {
      memoryPressure: 'low' as const,
      concurrentLoads: 0,
      queueDepth: 0
    };
  }
}

export const metricsService = new PerformanceMetricsService();
```

### Initialize in App

```typescript
// App.tsx or _layout.tsx
import { metricsService } from './services/performanceMetrics';

useEffect(() => {
  // Start sending metrics
  metricsService.start();

  return () => {
    metricsService.stop();
  };
}, []);
```

## Production Deployment

### Option 1: Vercel (Dashboard) + Railway (Server)

#### Deploy Dashboard to Vercel:
```bash
npm i -g vercel
vercel
```

#### Deploy Server to Railway:
```bash
npm i -g @railway/cli
railway init
railway up
```

Update your `.env` with the Railway server URL.

### Option 2: Docker

Build and run both services:

```bash
# Dashboard
docker build -t performance-dashboard .
docker run -p 3001:80 performance-dashboard

# Server
cd server
docker build -t performance-server .
docker run -p 3000:3000 performance-server
```

### Option 3: Single VPS

Use PM2 to manage both processes:

```bash
npm i -g pm2

# Start server
cd server
pm2 start index.js --name "metrics-server"

# Build and serve dashboard
cd ..
npm run build
pm2 serve dist 3001 --name "metrics-dashboard"

pm2 save
pm2 startup
```

## Troubleshooting

### Dashboard shows "Waiting for metrics..."

1. Check server is running: `curl http://localhost:3000/health`
2. Check WebSocket connection in browser console
3. Verify CORS settings in server

### Metrics not updating

1. Check mobile app is sending data: Look at server logs
2. Verify API endpoint URL is correct
3. Check network connectivity

### High memory usage

1. Reduce metrics history size in store (currently 100)
2. Increase send interval (currently 5s)
3. Implement data aggregation

## Next Steps

1. Customize alert thresholds in `useAlerts` hook
2. Add authentication if deploying publicly
3. Set up database for historical data
4. Configure monitoring alerts (email, Slack, etc.)
5. Add export functionality for reports

## Support

For issues or questions, check:
- Server logs: `cd server && npm start`
- Browser console for dashboard errors
- Network tab for API calls

## License

MIT
