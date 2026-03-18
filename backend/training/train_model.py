import pandas as pd
import pickle

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder

from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score

from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier

from imblearn.over_sampling import SMOTE

# -------------------------------
# LOAD DATA
# -------------------------------
print("📂 Loading dataset...")
df = pd.read_csv("../dataset/fraud.csv")

# 🔥 SPEED OPTIMIZATION (IMPORTANT)
df = df.sample(n=100000, random_state=42)

# -------------------------------
# CLEAN DATA
# -------------------------------
print("🧹 Cleaning dataset...")

if "nameOrig" in df.columns:
    df = df.drop(["nameOrig", "nameDest"], axis=1)

# -------------------------------
# ENCODE DATA
# -------------------------------
print("🔠 Encoding 'type'...")
encoder = LabelEncoder()
df["type"] = encoder.fit_transform(df["type"])

# -------------------------------
# FEATURES & TARGET
# -------------------------------
X = df[[
    "step",
    "type",
    "amount",
    "oldbalanceOrg",
    "newbalanceOrig",
    "oldbalanceDest",
    "newbalanceDest"
]]

y = df["isFraud"]

# -------------------------------
# HANDLE IMBALANCE (SMOTE)
# -------------------------------
print("⚖️ Applying SMOTE...")
smote = SMOTE(random_state=42)
X_res, y_res = smote.fit_resample(X, y)

# -------------------------------
# SPLIT DATA
# -------------------------------
print("✂️ Splitting dataset...")
X_train, X_test, y_train, y_test = train_test_split(
    X_res, y_res, test_size=0.2, random_state=42
)

# -------------------------------
# MODELS
# -------------------------------
models = {
    "Logistic Regression": LogisticRegression(max_iter=200),
    "Decision Tree": DecisionTreeClassifier(),
    "Random Forest": RandomForestClassifier(n_estimators=30),
    "XGBoost": XGBClassifier(use_label_encoder=False, eval_metric="logloss")
}

trained_models = {}
results = {}

# -------------------------------
# TRAIN + EVALUATE
# -------------------------------
print("\n🚀 Training Models...\n")

for name, model in models.items():
    print(f"🔹 Training {name}...")

    model.fit(X_train, y_train)
    preds = model.predict(X_test)

    acc = accuracy_score(y_test, preds)
    prec = precision_score(y_test, preds)
    rec = recall_score(y_test, preds)
    f1 = f1_score(y_test, preds)

    print(f"{name} Results:")
    print(f"Accuracy : {acc:.4f}")
    print(f"Precision: {prec:.4f}")
    print(f"Recall   : {rec:.4f}")
    print(f"F1 Score : {f1:.4f}\n")

    trained_models[name] = model

    results[name] = {
        "accuracy": acc,
        "precision": prec,
        "recall": rec,
        "f1": f1
    }

# -------------------------------
# SAVE MODELS
# -------------------------------
print("💾 Saving models...")

pickle.dump(trained_models["Random Forest"], open("../models/random_forest.pkl", "wb"))
pickle.dump(trained_models["XGBoost"], open("../models/xgboost.pkl", "wb"))
pickle.dump(trained_models["Logistic Regression"], open("../models/logistic.pkl", "wb"))
pickle.dump(trained_models["Decision Tree"], open("../models/decision_tree.pkl", "wb"))
pickle.dump(encoder, open("../models/encoder.pkl", "wb"))

# Save results (VERY IMPORTANT FOR FRONTEND)
pickle.dump(results, open("../models/model_results.pkl", "wb"))

print("🎉 All models + results saved successfully!")