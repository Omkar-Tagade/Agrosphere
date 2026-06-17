import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.cluster import KMeans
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

for col in ["state", "cropType", "category"]:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col])
    encoders[col] = le

# Features for clustering
X = df[[
    "state",
    "cropType",
    "landSize",
    "age",
    "income",
    "category"
]]

# Train KMeans
kmeans = KMeans(
    n_clusters=3,
    random_state=42
)

kmeans.fit(X)

# Save model
joblib.dump(kmeans, "models/kmeans_model.pkl")

print("✅ KMeans model trained successfully")