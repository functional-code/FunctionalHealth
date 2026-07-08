from processor import SignLanguageProcessor
import cv2
import base64

proc = SignLanguageProcessor()
print("Processor initialized successfully.")

# create a dummy image
img = cv2.imread(r"C:\Users\taish\Desktop\FunctionalCodebase\Projects\FunctionalHealth\functionalAccess\functional-access-api\ai_engine\yolov5_best.pt") # just to get a path, actually let's just make a dummy np array
import numpy as np
dummy_frame = np.zeros((480, 640, 3), dtype=np.uint8)

# encode to base64
_, buf = cv2.imencode(".jpg", dummy_frame)
b64 = base64.b64encode(buf.tobytes()).decode("utf-8")

pred, conf, b64_out = proc.process_frame(b64)
print(f"Prediction: {pred}, Confidence: {conf}")
print(f"Output frames base64 length: {len(b64_out) if b64_out else 0}")
