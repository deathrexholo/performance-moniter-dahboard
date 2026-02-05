import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { useWebSocket } from './hooks/useWebSocket';
import { useAlerts } from './hooks/useAlerts';

// For development, you can use mock data
const WEBSOCKET_URL = import.meta.env.VITE_WEBSOCKET_URL || 'http://localhost:3000';

function App() {
  const [wsUrl] = useState(WEBSOCKET_URL);
  
  // Connect to WebSocket
  useWebSocket(wsUrl);
  
  // Monitor alerts
  useAlerts();

  return <Dashboard />;
}

export default App;
