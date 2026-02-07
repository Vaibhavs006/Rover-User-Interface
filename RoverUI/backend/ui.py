# rover_ui_integrated.py
# Complete RoverUI system in a single file for Jetson Nano deployment
# Includes WebSocket camera server + HTTP server for React frontend
# Run with: python rover_ui_integrated.py

import asyncio
import json
import logging
import base64
import websockets
from websockets.server import WebSocketServerProtocol
import cv2
import numpy as np
from typing import Dict, Optional
from dataclasses import dataclass
from datetime import datetime
from http.server import HTTPServer, SimpleHTTPRequestHandler
import threading
import os

# ...existing code...
