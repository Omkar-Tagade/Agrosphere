from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import logging

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for Spring Boot communication

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load models and encoders
try:
    model = joblib.load("models/scheme_model.pkl")
    kmeans = joblib.load("models/kmeans_model.pkl")
    encoders = joblib.load("models/encoders.pkl")
    logger.info("✅ Models and encoders loaded successfully")
except Exception as e:
    logger.error(f"❌ Failed to load models: {e}")
    model = None
    kmeans = None
    encoders = None

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'service': 'ML Prediction Service',
        'model_loaded': model is not None
    }), 200

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        logger.info(f"📥 Received request: {data}")
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        if model is None or kmeans is None or encoders is None:
            # Fallback values if models are not loaded
            return jsonify({
                "eligible": 1,
                "probability": 0.50,
                "cluster": 0
            }), 200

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
        pred = model.predict(prediction_input)[0]

        # Probability
        raw_probability = model.predict_proba(prediction_input)[0][1]

        # smooth probability
        probability = round(0.6 + (raw_probability * 0.35), 4)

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

        return jsonify({
            "eligible": int(prediction),
            "probability": round(float(probability), 4),
            "cluster": cluster
        }), 200

    except Exception as e:
        logger.error(f"❌ Error during prediction: {e}")
        return jsonify({
            "error": str(e),
            "eligible": 1,
            "probability": 0.50,
            "cluster": 0
        }), 200

if __name__ == '__main__':
    print("🚀 Starting Flask ML Service on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)