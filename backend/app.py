from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np

app = Flask(__name__)
CORS(app)

# Feature mapping (for demonstration/mock logic)
# Correct order for 17 features
FEATURES = [
    "gender", "age_group", "family_history", "medical_care", "bp_medication",
    "symptom_severity", "shortness_of_breath", "vision_changes", "nosebleeds", "diagnosis_time",
    "systolic", "diastolic", "healthy_diet", "bmi", "smoking",
    "alcohol", "physical_activity"
]

def calculate_risk(data):
    # Mock logic based on key clinical indicators
    # In a real scenario, this would load a .pkl model
    try:
        systolic = int(data.get('systolic', 0))
        diastolic = int(data.get('diastolic', 0))
        severity = data.get('symptom_severity', 'None')
        
        # Risk levels based on BP ranges (Simplified)
        risk_score = 0
        if systolic >= 140 or diastolic >= 90:
            risk_score = 3  # Stage 2
            status = "High Risk (Hypertension Stage 2)"
            color = "red"
        elif systolic >= 130 or diastolic >= 80:
            risk_score = 2  # Stage 1
            status = "Moderate Risk (Hypertension Stage 1)"
            color = "orange"
        elif systolic >= 120 or diastolic < 80:
            risk_score = 1  # Elevated
            status = "Elevated Blood Pressure"
            color = "yellow"
        else:
            risk_score = 0  # Normal
            status = "Normal Blood Pressure"
            color = "green"

        recommendations = [
            "Maintain current healthy lifestyle" if risk_score == 0 else "Consult a healthcare provider",
            "Regular physical activity (150 minutes/week)",
            "Continue balanced, low-sodium diet",
            "Annual blood pressure monitoring" if risk_score < 2 else "Frequent blood pressure monitoring",
            "Regular health check-ups"
        ]

        return {
            "status": status,
            "confidence": "87.5%",
            "risk_level": "LOW RISK" if risk_score < 2 else "HIGH RISK",
            "recommendations": recommendations,
            "color": color
        }
    except Exception as e:
        return {"error": str(e)}

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
    
    result = calculate_risk(data)
    return jsonify(result)

if __name__ == '__main__':
    print("Hypertension Prediction Backend running on port 5000...")
    app.run(debug=True, port=5000)
