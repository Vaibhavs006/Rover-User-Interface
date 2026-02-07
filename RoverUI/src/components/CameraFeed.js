import React, { useEffect, useRef, useState } from 'react';

function CameraFeed({ config }) {
  const [image, setImage] = useState(null);
  const [connected, setConnected] = useState(false);
  const [sourceConnected, setSourceConnected] = useState(false);
  const [fps, setFps] = useState(0);
  const [lastUpdate, setLastUpdate] = useState(null);
  const frameCount = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    const ws = new WebSocket(`ws://${window.location.hostname}:${config.port}`);
    ws.onopen = () => setConnected(true);
    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        if (message.image) setImage(`data:image/jpeg;base64,${message.image}`);
        setSourceConnected(message.source_connected || false);
        setLastUpdate(new Date(message.timestamp));
        frameCount.current++;
        const now = Date.now();
        const elapsed = (now - lastTime.current) / 1000;
        if (elapsed >= 1) {
          setFps(Math.round(frameCount.current / elapsed));
          frameCount.current = 0;
          lastTime.current = now;
        }
      } catch {}
    };
    ws.onerror = () => setConnected(false);
    ws.onclose = () => setTimeout(() => window.location.reload(), 3000);
    return () => ws.close();
  }, [config.port]);

  return (
    <div className="relative bg-black rounded-lg overflow-hidden border border-zinc-700 hover:border-zinc-500 transition-colors h-full">
      <div className="relative w-full h-full camera-feed bg-zinc-950 flex items-center justify-center">
        {image ? (
          <img src={image} alt={config.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-500">
            <div className="text-6px mb-2">📷</div>
            <span className="text-sm">Connecting...</span>
          </div>
        )}
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-1">
          <div className="flex items-start justify-between">
            <div className="bg-black/70 px-1.5 py-0.5 rounded text-xs font-semibold text-white">
              {config.name}
            </div>
            <div className="flex gap-1">
              <div className={`status-dot ${connected ? 'status-online' : 'status-offline'}`} title="Client connection"></div>
              <div className={`status-dot ${sourceConnected ? 'status-online' : 'status-offline'}`} title="Source connection"></div>
            </div>
          </div>
          <div className="text-right">
            <div className="bg-black/70 px-1.5 py-0.5 rounded text-xs text-gray-300 font-mono">
              <div>{fps} FPS</div>
              <div className="text-gray-500 text-xs">{lastUpdate ? lastUpdate.toLocaleTimeString() : ''}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CameraFeed;
