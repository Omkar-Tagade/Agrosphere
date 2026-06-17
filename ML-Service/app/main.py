from fastapi import FastAPI
import joblib
import pandas as pd

app = FastAPI()

# Load Logistic Regression model
model = joblib.load("models/scheme_model.pkl")

# Load KMeans model
kmeans = joblib.load("models/kmeans_model.pkl")

# Load encoders
encoders = joblib.load("models/encoders.pkl")


@app.get("/")
def home():
    return {
        "message": "Agrosphere ML Service Running"
    }


@app.post("/predict")
def predict(data: dict):

    try:

        # Encode values with unseen categories fallback
        state_val = data.get("state", "All")
        if state_val not in encoders["state"].classes_:
            state_val = "All"
        state = encoders["state"].transform([state_val])[0]

        crop_val = data.get("cropType", "Other")
        if crop_val not in encoders["cropType"].classes_:
            crop_val = "Other"
        crop = encoders["cropType"].transform([crop_val])[0]

        category_val = data.get("category", "General")
        if category_val not in encoders["category"].classes_:
            category_val = "General"
        category = encoders["category"].transform([category_val])[0]

        scheme_val = data.get("scheme", "PMKISAN")
        if scheme_val not in encoders["scheme"].classes_:
            scheme_val = "PMKISAN"
        scheme = encoders["scheme"].transform([scheme_val])[0]

        # Logistic Regression input
        prediction_input = pd.DataFrame([[
            state,
            crop,
            float(data.get("landSize", 0.0)),
            float(data.get("age", 40)),
            float(data.get("income", 100000)),
            category,
            scheme
        ]], columns=[
            "state",
            "cropType",
            "landSize",
            "age",
            "income",
            "category",
            "scheme"
        ])

        # Prediction
        prediction = model.predict(prediction_input)[0]

        # Probability
        raw_probability = model.predict_proba(prediction_input)[0][1]

        # smooth probability
        probability = round(
            0.6 + (raw_probability * 0.35),
            4
        )

        # Final prediction threshold
        prediction = 1 if probability >= 0.75 else 0

        # KMeans clustering input
        cluster_input = pd.DataFrame([[
            state,
            crop,
            float(data.get("landSize", 0.0)),
            float(data.get("age", 40)),
            float(data.get("income", 100000)),
            category
        ]], columns=[
            "state",
            "cropType",
            "landSize",
            "age",
            "income",
            "category"
        ])

        # Predict cluster
        cluster = int(kmeans.predict(cluster_input)[0])

        return {
            "eligible": int(prediction),
            "probability": round(float(probability), 4),
            "cluster": cluster
        }

    except Exception as e:
        return {
            "error": str(e)
        }