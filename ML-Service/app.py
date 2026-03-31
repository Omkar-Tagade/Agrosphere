from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import logging

# Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable CORS for Spring Boot communication

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load pre-trained K-Means model
try:
    model = joblib.load('kmeans_model.pkl')
    logger.info("✅ K-Means model loaded successfully")
except Exception as e:
    logger.error(f"❌ Failed to load model: {e}")
    model = None

# Crop type encoding (same as used during training)
CROP_ENCODING = {
    'Rice': 0,
    'Wheat': 1,
    'Cotton': 2,
    'Sugarcane': 3,
    'Maize': 4,
    'Pulses': 5,
    'Vegetables': 6,
    'Fruits': 7,
    'Oilseeds': 8,
    'Tea': 9,
    'Coffee': 10,
    'Spices': 11,
    'Other': 12
}

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'ML Prediction Service',
        'model_loaded': model is not None
    }), 200

@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict farmer cluster based on land size and crop type
    
    Expected Input:
    {
        "landSize": 5.5,
        "cropType": "Rice"
    }
    
    Output:
    {
        "cluster": 0,
        "confidence": "high",
        "message": "Prediction successful"
    }
    """
    try:
        # Get JSON data from request
        data = request.get_json()
        logger.info(f"📥 Received prediction request: {data}")
        
        # Validate input
        if not data:
            return jsonify({
                'error': 'No data provided',
                'message': 'Request body cannot be empty'
            }), 400
        
        if 'landSize' not in data or 'cropType' not in data:
            return jsonify({
                'error': 'Missing required fields',
                'message': 'Both landSize and cropType are required'
            }), 400
        
        # Extract features
        land_size = float(data['landSize'])
        crop_type = data['cropType']
        
        # Validate land size
        if land_size <= 0:
            return jsonify({
                'error': 'Invalid land size',
                'message': 'Land size must be greater than 0'
            }), 400
        
        # Encode crop type
        crop_encoded = CROP_ENCODING.get(crop_type, 12)  # Default to 'Other'
        logger.info(f"🌾 Crop type '{crop_type}' encoded as: {crop_encoded}")
        
        # Prepare feature vector [landSize, cropType_encoded]
        features = np.array([[land_size, crop_encoded]])
        
        # Check if model is loaded
        if model is None:
            return jsonify({
                'error': 'Model not available',
                'message': 'ML model failed to load'
            }), 503
        
        # Make prediction
        cluster = int(model.predict(features)[0])
        logger.info(f"✅ Predicted cluster: {cluster}")
        
        # Determine confidence (based on land size thresholds)
        confidence = "high"
        if 2 <= land_size <= 3 or 8 <= land_size <= 10:
            confidence = "medium"  # Boundary cases
        
        # Return prediction
        return jsonify({
            'cluster': cluster,
            'confidence': confidence,
            'message': 'Prediction successful',
            'input': {
                'landSize': land_size,
                'cropType': crop_type
            }
        }), 200
        
    except ValueError as ve:
        logger.error(f"❌ Value error: {ve}")
        return jsonify({
            'error': 'Invalid data type',
            'message': str(ve)
        }), 400
        
    except Exception as e:
        logger.error(f"❌ Prediction error: {e}")
        return jsonify({
            'error': 'Prediction failed',
            'message': str(e)
        }), 500

if __name__ == '__main__':
    print("🚀 Starting Flask ML Service on http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)