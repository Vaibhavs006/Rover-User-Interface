import asyncio
import json
import logging
import base64
import websockets
from websockets.server import WebSocketServerProtocol
import cv2
import numpy as np
from datetime import datetime
import threading
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

from camera_config import CAMERA_CONFIGS, CameraConfig, HTTP_SERVER_PORT, JETSON_IP
from frame_buffer import CameraFrameBuffer

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

frame_buffer = CameraFrameBuffer(CAMERA_CONFIGS)
