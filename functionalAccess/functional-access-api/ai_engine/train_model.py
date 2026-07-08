"""
train_model.py
==============
Train a Keras dense network on hand-landmark data collected by data_collection.py.

Usage:
    python ai_engine/train_model.py

Input:
    ai_engine/data/X.npy  — float32 (N, 63)
    ai_engine/data/y.npy  — int32   (N,)

Output:
    ai_engine/sign_model.keras     — saved Keras model (full format)
    ai_engine/label_map.npy        — mapping: int index → gesture name (object array)
"""

import os
import numpy as np

# ── TensorFlow / Keras ──────────────────────────────────────────────────────
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
from tensorflow.keras.callbacks import (
    ModelCheckpoint,
    EarlyStopping,
    ReduceLROnPlateau,
)
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

# ── Paths ───────────────────────────────────────────────────────────────────
BASE_DIR  = os.path.dirname(__file__)
DATA_DIR  = os.path.join(BASE_DIR, "data")
X_PATH    = os.path.join(DATA_DIR, "X.npy")
Y_PATH    = os.path.join(DATA_DIR, "y.npy")
MODEL_OUT = os.path.join(BASE_DIR, "sign_model.keras")
LABEL_OUT = os.path.join(BASE_DIR, "label_map.npy")

# ── Gesture label map (must match data_collection.py) ───────────────────────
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


def build_model(input_dim: int, num_classes: int) -> keras.Model:
    """Dense residual-style network for landmark classification."""
    inputs = keras.Input(shape=(input_dim,), name="landmarks")

    x = layers.Dense(256, activation="relu")(inputs)
    x = layers.BatchNormalization()(x)
    x = layers.Dropout(0.3)(x)

    x = layers.Dense(128, activation="relu")(x)
    x = layers.BatchNormalization()(x)
    x = layers.Dropout(0.3)(x)

    x = layers.Dense(64, activation="relu")(x)
    x = layers.Dropout(0.2)(x)

    outputs = layers.Dense(num_classes, activation="softmax", name="predictions")(x)

    model = keras.Model(inputs, outputs, name="sign_language_classifier")
    return model


def train():
    # ── Load data ──────────────────────────────────────────────────────────
    if not os.path.exists(X_PATH) or not os.path.exists(Y_PATH):
        print("ERROR: Training data not found.")
        print(f"  Expected: {X_PATH}")
        print("  Run data_collection.py first to collect samples.")
        return

    X = np.load(X_PATH).astype(np.float32)
    y_raw = np.load(Y_PATH).astype(np.int32)

    print(f"Loaded X: {X.shape}  y: {y_raw.shape}")

    # ── Encode labels ──────────────────────────────────────────────────────
    le = LabelEncoder()
    y_encoded = le.fit_transform(y_raw)          # 0 … num_classes-1
    num_classes = len(le.classes_)
    print(f"Classes ({num_classes}): {list(le.classes_)}")

    # Build string label map (index → gesture name)
    label_map = np.array(
        [GESTURE_LABELS.get(int(c), str(c)) for c in le.classes_],
        dtype=object,
    )
    np.save(LABEL_OUT, label_map)
    print(f"Label map saved → {LABEL_OUT}")

    # ── One-hot encode ─────────────────────────────────────────────────────
    y_onehot = keras.utils.to_categorical(y_encoded, num_classes)

    # ── Train / val split ─────────────────────────────────────────────────
    X_train, X_val, y_train, y_val = train_test_split(
        X, y_onehot, test_size=0.2, random_state=42, stratify=y_encoded
    )
    print(f"Train: {len(X_train)}  Val: {len(X_val)}")

    # ── Normalise (per-feature mean/std from training set) ─────────────────
    mu  = X_train.mean(axis=0)
    std = X_train.std(axis=0) + 1e-6
    X_train = (X_train - mu) / std
    X_val   = (X_val   - mu) / std

    # Save normalisation stats alongside the model
    np.save(os.path.join(BASE_DIR, "norm_mu.npy"),  mu)
    np.save(os.path.join(BASE_DIR, "norm_std.npy"), std)

    # ── Build & compile ────────────────────────────────────────────────────
    model = build_model(input_dim=X.shape[1], num_classes=num_classes)
    model.compile(
        optimizer=keras.optimizers.Adam(learning_rate=1e-3),
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )
    model.summary()

    # ── Callbacks ─────────────────────────────────────────────────────────
    callbacks = [
        ModelCheckpoint(
            MODEL_OUT,
            monitor="val_accuracy",
            save_best_only=True,
            verbose=1,
        ),
        EarlyStopping(
            monitor="val_loss",
            patience=15,
            restore_best_weights=True,
            verbose=1,
        ),
        ReduceLROnPlateau(
            monitor="val_loss",
            factor=0.5,
            patience=5,
            min_lr=1e-6,
            verbose=1,
        ),
    ]

    # ── Fit ────────────────────────────────────────────────────────────────
    history = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=150,
        batch_size=32,
        callbacks=callbacks,
        verbose=1,
    )

    # ── Final evaluation ───────────────────────────────────────────────────
    val_loss, val_acc = model.evaluate(X_val, y_val, verbose=0)
    print(f"\n✓ Best val accuracy : {val_acc * 100:.2f}%")
    print(f"  Model saved       → {MODEL_OUT}")


if __name__ == "__main__":
    train()
