import pandas as pd
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score


BASE_DIR = os.path.dirname(__file__)

DATA_PATH = os.path.join(BASE_DIR, "dataset", "readiness_data.csv")
MODEL_DIR = os.path.join(BASE_DIR, "model")
MODEL_PATH = os.path.join(MODEL_DIR, "readiness_model.pkl")


# -------- LOAD DATA --------

data = pd.read_csv(DATA_PATH)

print("Columns:", data.columns)


# -------- FEATURES & TARGET --------

X = data.drop("readiness", axis=1)   # all inputs
y = data["readiness"]                # output


# -------- TRAIN TEST SPLIT --------

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)


# -------- MODEL --------

model = RandomForestClassifier(n_estimators=200, random_state=42)
model.fit(X_train, y_train)


# -------- EVALUATION --------

y_pred = model.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)

print(f"✅ Model trained successfully")
print(f"🎯 Accuracy: {accuracy*100:.2f}%")


# -------- SAVE MODEL --------

os.makedirs(MODEL_DIR, exist_ok=True)

joblib.dump(model, MODEL_PATH)

print(f"💾 Model saved at: {MODEL_PATH}")