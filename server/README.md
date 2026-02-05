# Performance Dashboard Server

Simple WebSocket server that receives metrics from your mobile app and broadcasts them to connected dashboard clients.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Server

```bash
npm start
```

The server will run on `http://localhost:3000`

### 3. Test with Mock Data

In a separate terminal:

```bash
node mock-data.js
```

This will send mock metrics every 2 seconds to test the dashboard.

## API Endpoints

### POST /api/metrics

Receives performance metrics from your mobile app.

**Request Body:**
```json
{
  "timestamp": 1234567890,
  "sessionId": "session-123",
  "totalBytesLoaded": 1500000,
  "bytesSaved": 3500000,
  "reductionPercentage": 70,
  "averageLoadTime": 85,
  "p50LoadTime": 60,
  "p95LoadTime": 120,
  "p99LoadTime": 180,
  "loadRatio": 0.95,
  "imagesInViewport": 10,
  "imagesPreloaded": 5,
  "cacheHitRate": 0.75,
  "networkQuality": "wifi",
  "memoryPressure": "low",
  "concurrentLoads": 2,
  "queueDepth": 3,
  "totalImagesLoaded": 45,
  "totalImagesRendered": 48
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "connectedClients": 1,
  "timestamp": 1234567890
}
```

## WebSocket Events

### Client → Server

No events needed from client.

### Server → Client

- `metrics`: Broadcasts performance metrics to all connected dashboards

## Integration with Mobile App

Add this to your mobile app to send metrics:

```typescript
// Send metrics to server
const sendMetrics = async (metrics: PerformanceMetrics) => {
  try {
    await fetch('http://your-server:3000/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metrics)
    });
  } catch (error) {
    console.error('Failed to send metrics:', error);
  }
};

// Send metrics every 5 seconds
setInterval(() => {
  const metrics = collectMetrics(); // Your metrics collection function
  sendMetrics(metrics);
}, 5000);
```

## Deployment

### Heroku

```bash
heroku create your-app-name
git push heroku main
```

### Railway

```bash
railway init
railway up
```

### Docker

```bash
docker build -t performance-server .
docker run -p 3000:3000 performance-server
```

## Environment Variables

- `PORT`: Server port (default: 3000)

## License

MIT
