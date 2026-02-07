# Vaibhav's RoverUI Setup

## Overview
The UI displays:
- Live camera feeds from the rover
- Telemetry (speed, battery, temperature, status)
- Status indicators for camera and rover connectivity
- Modular dashboard for mission control, environment, and system stats

## Project Structure
- `RoverUI/` — All code and assets (backend, frontend, config, components)
	- `backend/` — Python backend scripts
	- `config/` — Configuration files (e.g., camera IPs)
	- `components/` — Reusable backend modules
	- `public/` — Static files for React UI
	- `src/` — React source code

## Frontend (UI) — How to start
1. Navigate to `RoverUI` directory:
	 ```
	 cd RoverUI
	 ```
2. Install dependencies:
	 ```
	 npm install
	 ```
3. Start the React UI:
	 ```
	 npm start
	 ```
4. Open your browser at [http://localhost:3000](http://localhost:3000)

## Where to change the rover IP
- Backend: Edit `RoverUI/config/camera_config.py` to update camera IP addresses and ports.
- Frontend: If needed, update WebSocket/HTTP endpoints in `src/config/cameraConfig.js`.

## Common errors & troubleshooting
- **WebSocket not connecting:**
	- Check rover IP and port in config files
	- Ensure backend server is running
- **No camera feed:**
	- Verify camera hardware and backend connection
	- Check logs for errors
- **UI not loading:**
	- Run `npm install` and `npm start` in `RoverUI`
	- Check browser console for errors

For further help, see code comments or contact the maintainer.
