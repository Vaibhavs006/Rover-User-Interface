from dataclasses import dataclass

@dataclass
class CameraConfig:
    name: str
    source_url: str
    source_port: int
    broadcast_port: int
    camera_id: str

CAMERA_CONFIGS = [
    CameraConfig("Front View", "ws://192.168.0.5", 8765, 9001, "front_view"),
    CameraConfig("Rear View", "ws://192.168.0.5", 8766, 9002, "rear_view"),
    CameraConfig("Top View", "ws://192.168.0.5", 8767, 9003, "top_view"),
    CameraConfig("Arm Camera", "ws://192.168.0.5", 8768, 9004, "arm_camera"),
    CameraConfig("ZED RGB", "ws://192.168.0.5", 8769, 9005, "zed_rgb"),
    CameraConfig("ZED Depth", "ws://192.168.0.5", 8770, 9006, "zed_depth"),
    CameraConfig("Extra Camera", "ws://192.168.0.5", 8771, 9007, "extra_camera"),
]

HTTP_SERVER_PORT = 8080
JETSON_IP = "0.0.0.0"  # Listen on all interfaces
