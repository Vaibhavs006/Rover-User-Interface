import React from 'react';

function TelemetryBar({ connected }) {
  return (
    <div className="bg-zinc-900 border-b border-zinc-700 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-blue-400">🛸 TaraUI</span>
        </div>
        <div className="flex items-center gap-6">
          <div>
            <span className="text-xs text-gray-400">Speed</span>
            <div className="text-sm font-mono text-white" id="telemetry-speed">0 km/h</div>
          </div>
          <div className="w-px h-6 bg-zinc-700"></div>
          <div>
            <span className="text-xs text-gray-400">Battery</span>
            <div className="text-sm font-mono text-white" id="telemetry-battery">0%</div>
          </div>
          <div className="w-px h-6 bg-zinc-700"></div>
          <div>
            <span className="text-xs text-gray-400">Temp</span>
            <div className="text-sm font-mono text-white" id="telemetry-temp">0°C</div>
          </div>
          <div className="w-px h-6 bg-zinc-700"></div>
          <div className="flex items-center gap-2" id="telemetry-status">
            <span className={`status-dot ${connected ? 'status-online' : 'status-offline'}`}></span>
            <span className={`text-xs font-semibold ${connected ? 'text-green-500' : 'text-red-500'}`}>{connected ? 'ONLINE' : 'OFFLINE'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TelemetryBar;
