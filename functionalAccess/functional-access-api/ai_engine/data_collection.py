"""
data_collection.py
==================
Run this script locally WITH a webcam to collect hand-landmark training data.

Usage:
    python ai_engine/data_collection.py

Controls:
    Press a NUMBER KEY (0-9) to start recording that gesture class.
    Press 'q' to quit and save.

Output:
    ai_engine/data/X.npy  — float32 array  (N_samples, 63)
    ai_engine/data/y.npy  — int32 array    (N_samples,)
"""

import cv2
import mediapipe as mp
import numpy as np
import os
import time

# ─────────────────────────────────────────
# Configuration — edit to add your gestures
# ─────────────────────────────────────────
GESTURE_LABELS = {
    0: "Hello",
    1: "Thank You",
    2: "Yes",
    3: "No",
    4: "I Love You",
    5: "Please",
    6: "Help",
    7: "Sorry",
    8: "Good",
    9: "Bad",
}
FRAMES_PER_CLASS = 200        # how many frames to capture per gesture
DATA_DIR = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(DATA_DIR, exist_ok=True)

# ─────────────────────────────────────────
# MediaPipe setup
# ─────────────────────────────────────────
mp_hands = mp.solutions.hands
mp_drawing = mp.solutions.drawing_utils
mp_drawing_styles = mp.solutions.drawing_styles

HAND_CONNECTIONS = mp_hands.HAND_CONNECTIONS

# Drawing specs for a vivid skeleton overlay
LANDMARK_STYLE = mp_drawing.DrawingSpec(
    color=(0, 255, 128), thickness=2, circle_radius=4
)
CONNECTION_STYLE = mp_drawing.DrawingSpec(
    color=(0, 180, 255), thickness=2
)


def extract_landmarks(hand_landmarks) -> np.ndarray:
    """Flatten 21 landmarks × (x, y, z) into a 63-float vector."""
    return np.array(
        [[lm.x, lm.y, lm.z] for lm in hand_landmarks.landmark],
        dtype=np.float32,
    ).flatten()


def collect():
    X_list, y_list = [], []
    current_class = -1
    frames_collected = 0
    collecting = False

    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        print("ERROR: Cannot open webcam.")
        return

    with mp_hands.Hands(
        static_image_mode=False,
        max_num_hands=2,
        min_detection_confidence=0.6,
        min_tracking_confidence=0.6,
    ) as hands:
        print("\n=== Sign Language Data Collector ===")
        print("Press a NUMBER key (0-9) to begin recording that gesture class.")
        print("Press 'q' to quit and save.\n")
        for k, v in GESTURE_LABELS.items():
            print(f"  [{k}] → {v}")
        print()

        while True:
            ret, frame = cap.read()
            if not ret:
                break

            frame = cv2.flip(frame, 1)
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            rgb.flags.writeable = False
            results = hands.process(rgb)
            rgb.flags.writeable = True
            annotated = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)

            # Draw skeleton for ALL detected hands
            if results.multi_hand_landmarks:
                for hand_lm in results.multi_hand_landmarks:
                    mp_drawing.draw_landmarks(
                        annotated,
                        hand_lm,
                        HAND_CONNECTIONS,
                        LANDMARK_STYLE,
                        CONNECTION_STYLE,
                    )

                # Collect feature vector for first hand
                if collecting and frames_collected < FRAMES_PER_CLASS:
                    vec = extract_landmarks(results.multi_hand_landmarks[0])
                    X_list.append(vec)
                    y_list.append(current_class)
                    frames_collected += 1

            # HUD overlay
            h, w = annotated.shape[:2]
            cv2.rectangle(annotated, (0, 0), (w, 50), (0, 0, 0), -1)

            if collecting:
                label = GESTURE_LABELS.get(current_class, "?")
                progress = frames_collected / FRAMES_PER_CLASS
                bar_w = int(w * progress)
                cv2.rectangle(annotated, (0, 40), (bar_w, 50), (0, 200, 80), -1)
                cv2.putText(
                    annotated,
                    f"Recording: [{current_class}] {label}  {frames_collected}/{FRAMES_PER_CLASS}",
                    (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    0.7, (0, 255, 128), 2,
                )
                if frames_collected >= FRAMES_PER_CLASS:
                    print(f"  ✓ Class [{current_class}] '{label}' done.")
                    collecting = False
                    frames_collected = 0
            else:
                cv2.putText(
                    annotated,
                    "Press 0-9 to record | q to save & quit",
                    (10, 30),
                    cv2.FONT_HERSHEY_SIMPLEX,
                    0.65, (200, 200, 200), 2,
                )

            cv2.imshow("Data Collector — FunctionalAccess", annotated)

            key = cv2.waitKey(1) & 0xFF
            if key == ord('q'):
                break
            elif ord('0') <= key <= ord('9'):
                cls = key - ord('0')
                if cls in GESTURE_LABELS:
                    current_class = cls
                    frames_collected = 0
                    collecting = True
                    print(f"  → Starting class [{cls}] '{GESTURE_LABELS[cls]}'")

    cap.release()
    cv2.destroyAllWindows()

    if X_list:
        X = np.array(X_list, dtype=np.float32)
        y = np.array(y_list, dtype=np.int32)
        np.save(os.path.join(DATA_DIR, "X.npy"), X)
        np.save(os.path.join(DATA_DIR, "y.npy"), y)
        print(f"\nSaved {len(X)} samples to {DATA_DIR}")
        print(f"X shape: {X.shape} | y shape: {y.shape}")
        # Print class distribution
        for cls_id in np.unique(y):
            print(f"  Class {cls_id} ({GESTURE_LABELS.get(cls_id,'?')}): {np.sum(y == cls_id)} samples")
    else:
        print("No data collected.")


if __name__ == "__main__":
    collect()
