import logging

from camera_config import CAMERA_CONFIGS
from frame_buffer import CameraFrameBuffer

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

frame_buffer = CameraFrameBuffer(CAMERA_CONFIGS)
