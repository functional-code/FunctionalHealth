"""
processor.py
============
Real-time sign language detection pipeline using YOLOv5 via torch.hub.

Stack:
  - OpenCV      : frame decode / re-encode
  - PyTorch     : YOLOv5 model inference
"""

from __future__ import annotations

import base64
import os
import time
from typing import Optional, Tuple

import cv2
import numpy as np

try:
    import torch
except ImportError:
    torch = None

# ── Paths ────────────────────────────────────────────────────────────────────
_BASE_DIR  = os.path.dirname(__file__)
MODEL_PATH = os.path.join(_BASE_DIR, "yolov5_best.pt")

# ── Helpers ──────────────────────────────────────────────────────────────────

def _decode_base64_frame(b64_string: str) -> Optional[np.ndarray]:
    """Decode a base64 JPEG/PNG string to a BGR numpy array."""
    try:
        if "," in b64_string:
            b64_string = b64_string.split(",", 1)[1]
        raw = base64.b64decode(b64_string)
        arr = np.frombuffer(raw, dtype=np.uint8)
        frame = cv2.imdecode(arr, cv2.IMREAD_COLOR)
        return frame  # None if decode fails
    except Exception:
        return None

def _encode_frame_to_base64(frame: np.ndarray, quality: int = 75) -> str:
    """Encode a BGR numpy array to a data-URI base64 JPEG string."""
    _, buf = cv2.imencode(".jpg", frame, [cv2.IMWRITE_JPEG_QUALITY, quality])
    b64 = base64.b64encode(buf.tobytes()).decode("utf-8")
    return f"data:image/jpeg;base64,{b64}"

# ── Main processor class ─────────────────────────────────────────────────────

class SignLanguageProcessor:
    """
    Wraps the real-time sign language pipeline using YOLOv5 bounding boxes.
    """

    def __init__(self) -> None:
        self._model = None
        self._model_available = False

        self._load_model()

        # throttle: track the last time each class was emitted
        self._class_last_emitted: dict[str, float] = {}
        self._cooldown_duration: float = 10.0   # seconds
        
        # for drawing the HUD
        self._hud_text: str = ""
        self._hud_clear_time: float = 0.0

    def _load_model(self) -> None:
        """Try to load the trained YOLOv5 model via torch.hub."""
        if torch is None:
            print("[SignLang] PyTorch is not installed. YOLOv5 inference disabled.")
            return

        if os.path.exists(MODEL_PATH):
            try:
                # Load custom YOLOv5 model using torch hub
                self._model = torch.hub.load('ultralytics/yolov5', 'custom', path=MODEL_PATH, force_reload=False)
                self._model.conf = 0.70  # set confidence threshold to 70%
                self._model_available = True
                print(f"[SignLang] YOLOv5 Model loaded: {MODEL_PATH}")
                print(f"[SignLang] Classes available: {self._model.names}")
            except Exception as exc:
                print(f"[SignLang] WARNING: Could not load YOLOv5 model via torch.hub — {exc}")
        else:
            print(f"[SignLang] No trained YOLO model found at {MODEL_PATH}.")

    def _draw_hud_corners(self, img, x1, y1, x2, y2, color=(0, 255, 128)):
        cx, cy = (x1 + x2) // 2, (y1 + y2) // 2
        l = max(15, min(x2 - x1, y2 - y1) // 5)
        
        # Thin outer border
        cv2.rectangle(img, (x1, y1), (x2, y2), color, 1)
        
        t = 3
        # Corners
        cv2.line(img, (x1, y1), (x1 + l, y1), color, t)
        cv2.line(img, (x1, y1), (x1, y1 + l), color, t)
        cv2.line(img, (x2, y1), (x2 - l, y1), color, t)
        cv2.line(img, (x2, y1), (x2, y1 + l), color, t)
        cv2.line(img, (x1, y2), (x1 + l, y2), color, t)
        cv2.line(img, (x1, y2), (x1, y2 - l), color, t)
        cv2.line(img, (x2, y2), (x2 - l, y2), color, t)
        cv2.line(img, (x2, y2), (x2, y2 - l), color, t)
        
        # Center tactical crosshair
        cv2.circle(img, (cx, cy), 4, color, -1)
        cv2.circle(img, (cx, cy), 15, color, 1)
        cv2.line(img, (cx - 20, cy), (cx + 20, cy), color, 1)
        cv2.line(img, (cx, cy - 20), (cx, cy + 20), color, 1)

    def process_frame(
        self, base64_string: str
    ) -> Tuple[Optional[str], float, Optional[str]]:
        """
        Process a single frame.

        Returns:
            (prediction, confidence, annotated_frame_base64)
        """
        try:
            frame = _decode_base64_frame(base64_string)
            if frame is None:
                return None, 0.0, None

            annotated = frame.copy()
            api_prediction = None
            api_confidence = 0.0
            hands_detected = False

            if self._model_available and self._model is not None:
                # Convert BGR to RGB for YOLOv5
                rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
                
                # Run YOLO inference
                results = self._model(rgb)
                
                # Extract predictions
                df = results.pandas().xyxy[0]
                
                if not df.empty:
                    hands_detected = True
                    # Get the row with the highest confidence
                    best_match = df.loc[df['confidence'].idxmax()]
                    detected_class = str(best_match['name'])
                    detected_conf = float(best_match['confidence'])
                    
                    # Draw all bounding boxes
                    for _, row in df.iterrows():
                        x1, y1, x2, y2 = int(row['xmin']), int(row['ymin']), int(row['xmax']), int(row['ymax'])
                        cls_name = row['name']
                        conf = float(row['confidence'])
                        
                        # Draw sci-fi tracking HUD box
                        self._draw_hud_corners(annotated, x1, y1, x2, y2, color=(0, 255, 128))
                        
                        # Draw label slightly above the box
                        box_label = f"{cls_name} {conf:.2f}"
                        (tw, th), _ = cv2.getTextSize(box_label, cv2.FONT_HERSHEY_SIMPLEX, 0.5, 1)
                        cv2.rectangle(annotated, (x1, y1 - th - 5), (x1 + tw, y1), (0, 255, 128), -1)
                        cv2.putText(
                            annotated, box_label,
                            (x1, y1 - 3),
                            cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                            (0, 0, 0), 1, cv2.LINE_AA,
                        )

                    now = time.time()
                    last_emitted = self._class_last_emitted.get(detected_class, 0.0)
                    
                    # Enforce the 10-second cooldown per class
                    if now - last_emitted >= self._cooldown_duration:
                        api_prediction = detected_class
                        api_confidence = detected_conf
                        self._class_last_emitted[detected_class] = now
                        
                        # Update HUD
                        self._hud_text = f"{detected_class}  {detected_conf * 100:.0f}%"
                        self._hud_clear_time = now + 4.0

            # ── Overlay: prediction label badge (HUD) ──────
            now = time.time()
            if now < self._hud_clear_time and self._hud_text:
                (tw, th), _ = cv2.getTextSize(self._hud_text, cv2.FONT_HERSHEY_SIMPLEX, 1.0, 2)
                pad = 12
                x1, y1 = 10, 10
                x2, y2 = x1 + tw + pad * 2, y1 + th + pad * 2
                overlay = annotated.copy()
                cv2.rectangle(overlay, (x1, y1), (x2, y2), (0, 0, 0), -1)
                cv2.addWeighted(overlay, 0.55, annotated, 0.45, 0, annotated)
                cv2.putText(
                    annotated, self._hud_text,
                    (x1 + pad, y2 - pad),
                    cv2.FONT_HERSHEY_SIMPLEX, 1.0,
                    (0, 255, 128), 2, cv2.LINE_AA,
                )

            if not hands_detected:
                cv2.putText(
                    annotated, "No sign detected",
                    (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.65,
                    (80, 80, 80), 1, cv2.LINE_AA,
                )

            annotated_b64 = _encode_frame_to_base64(annotated)

            return api_prediction, api_confidence, annotated_b64

        except Exception as exc:
            import traceback
            traceback.print_exc()
            print(f"[SignLang] Error in process_frame: {exc}")
            return None, 0.0, None

    def cleanup(self) -> None:
        """Release resources (not strictly required for YOLO inference)."""
        pass
