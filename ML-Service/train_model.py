import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression
import joblib

# Load dataset
df = pd.read_csv("dataset/farmer_scheme_dataset.csv")

# Ensure Other category exists
if "Other" not in df["cropType"].values:
    df.loc[len(df)] = [
        "All",
        "Other",
        2,
        35,
        100000,
        "General",
        "PMKISAN",
        1
    ]

# Encode categorical columns
encoders = {}

for col in ["state", "cropType", "category", "scheme"]:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    encoders[col] = le

# Features
X = df[["state", "cropType", "landSize", "age", "income", "category", "scheme"]]

# Target
y = df["eligible"]

# Train model
model = LogisticRegression(max_iter=1000)
model.fit(X, y)

# Save model
joblib.dump(model, "models/scheme_model.pkl")
joblib.dump(encoders, "models/encoders.pkl")

print("✅ Model trained successfully")