from typing import Dict, Optional
from datetime import datetime

class CameraFrameBuffer:
    """Thread-safe buffer for the latest frame from each camera"""
    def __init__(self, camera_configs):
        self.frames: Dict[str, Optional[bytes]] = {cfg.camera_id: None for cfg in camera_configs}
        self.timestamps: Dict[str, Optional[datetime]] = {cfg.camera_id: None for cfg in camera_configs}
        self.frame_counts: Dict[str, int] = {cfg.camera_id: 0 for cfg in camera_configs}
        self.connection_status: Dict[str, bool] = {cfg.camera_id: False for cfg in camera_configs}

    async def set_frame(self, camera_id: str, frame_base64: str, timestamp: datetime = None):
        self.frames[camera_id] = frame_base64.encode() if isinstance(frame_base64, str) else frame_base64
        self.timestamps[camera_id] = timestamp or datetime.now()
        self.frame_counts[camera_id] += 1

    def get_frame(self, camera_id: str) -> Optional[bytes]:
        return self.frames.get(camera_id)

    def set_connection_status(self, camera_id: str, connected: bool):
        self.connection_status[camera_id] = connected

    def get_status(self) -> Dict:
        return {
            "timestamp": datetime.now().isoformat(),
            "cameras": {
                camera_id: {
                    "connected": self.connection_status.get(camera_id, False),
                    "frames_received": self.frame_counts.get(camera_id, 0),
                    "last_frame": self.timestamps[camera_id].isoformat() if self.timestamps[camera_id] else None
                }
                for camera_id in self.frames.keys()
            }
        }
