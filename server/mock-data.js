import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

const sessionId = `session-${Date.now()}`;
let counter = 0;

// Generate mock metrics
function generateMockMetrics() {
  counter++;
  
  const networkQualities = ['wifi', '4g', '3g', '2g'];
  const memoryPressures = ['low', 'medium', 'high', 'critical'];
  
  // Simulate realistic values
  const totalImagesLoaded = 50 + Math.floor(Math.random() * 50);
  const totalImagesRendered = Math.floor(totalImagesLoaded * (0.8 + Math.random() * 0.3));
  const loadRatio = totalImagesLoaded / totalImagesRendered;
  
  const baselineBytes = 5000000; // 5MB baseline
  const totalBytesLoaded = Math.floor(baselineBytes * (0.3 + Math.random() * 0.3)); // 30-60% of baseline
  const bytesSaved = baselineBytes - totalBytesLoaded;
  const reductionPercentage = (bytesSaved / baselineBytes) * 100;
  
  return {
    timestamp: Date.now(),
    sessionId,
    
    // Data Usage
    totalBytesLoaded,
    bytesSaved,
    reductionPercentage,
    
    // Load Performance
    averageLoadTime: 50 + Math.random() * 100,
    p50LoadTime: 40 + Math.random() * 60,
    p95LoadTime: 80 + Math.random() * 120,
    p99LoadTime: 150 + Math.random() * 150,
    
    // Load Efficiency
    loadRatio,
    imagesInViewport: Math.floor(totalImagesRendered * 0.6),
    imagesPreloaded: Math.floor(totalImagesRendered * 0.2),
    cacheHitRate: 0.6 + Math.random() * 0.3,
    
    // Network Quality
    networkQuality: networkQualities[Math.floor(Math.random() * networkQualities.length)],
    
    // Memory
    memoryPressure: memoryPressures[Math.floor(Math.random() * memoryPressures.length)],
    concurrentLoads: Math.floor(Math.random() * 5),
    queueDepth: Math.floor(Math.random() * 10),
    
    // Counts
    totalImagesLoaded,
    totalImagesRendered
  };
}

socket.on('connect', () => {
  console.log('✅ Connected to server');
  console.log('📊 Sending mock metrics every 2 seconds...');
  
  // Send metrics every 2 seconds
  setInterval(() => {
    const metrics = generateMockMetrics();
    
    // Send via HTTP API (simulating mobile app)
    fetch('http://localhost:3000/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(metrics)
    }).catch(err => console.error('Error sending metrics:', err));
    
    console.log(`📤 Sent metrics #${counter}`);
  }, 2000);
});

socket.on('disconnect', () => {
  console.log('❌ Disconnected from server');
});

socket.on('connect_error', (error) => {
  console.error('Connection error:', error.message);
});
