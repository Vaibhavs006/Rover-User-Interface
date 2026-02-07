import React, { useEffect, useState } from 'react';
import { CAMERA_CONFIGS } from './config/cameraConfig';
import CameraFeed from './components/CameraFeed';
import TelemetryBar from './components/TelemetryBar';

function App() {
  const [telemetry, setTelemetry] = useState({ connected: false });

  useEffect(() => {
    const ws = new WebSocket(`ws://${window.location.hostname}:9000`);
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        const allConnected = Object.values(data.cameras).every(cam => cam.connected);
        setTelemetry({ connected: allConnected });
      } catch (e) {
        setTelemetry({ connected: false });
      }
    };
    ws.onerror = () => setTelemetry({ connected: false });
    ws.onclose = () => setTimeout(() => window.location.reload(), 3000);
    return () => ws.close();
  }, []);

  return (
    <div className="flex flex-col h-screen bg-black">
      <TelemetryBar connected={telemetry.connected} />
      <div className="flex-1 p-1 bg-black">
        <div className="grid grid-cols-6 grid-rows-4 gap-1 h-full" id="camera-grid">
          {CAMERA_CONFIGS.map(config => (
            <CameraFeed key={config.id} config={config} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
