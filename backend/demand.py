import pandas as pd
import joblib
from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.linear_model import LinearRegression
import numpy as np

# Load the trained model
model = joblib.load('models/blood_donation_model.pkl')

# Default values for missing features (from your training data)
df = pd.read_csv("blood_demand_data.csv")
df['Temperature'] = df['Temperature'].mean()
df['HistoricalBloodUsage'] = df['HistoricalBloodUsage'].mean()
df['HospitalAdmissions'] = df['HospitalAdmissions'].mean()
df['BloodDonorsAvailable'] = df['BloodDonorsAvailable'].mean()
df['Events'] = 0

# Initialize the Flask app
app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    
    # Extract Date and Population
    date = data.get("Date")
    population = data.get("Population")
    
    # Convert Date to DayOfWeek and Month
    date = pd.to_datetime(date)
    day_of_week = date.dayofweek  # 0=Monday, 1=Tuesday, etc.
    month = date.month  # Month as an integer (1-12)


    input_data = pd.DataFrame([{
        'DayOfWeek': day_of_week,
        'Month': month,
        'Population': population,
        'Events': 0,  # Default value for events
        'HistoricalBloodUsage': df['HistoricalBloodUsage'].mean(),  # Default mean value
        'HospitalAdmissions': df['HospitalAdmissions'].mean(),  # Default mean value
        'BloodDonorsAvailable': df['BloodDonorsAvailable'].mean(),  # Default mean value
        'Temperature': df['Temperature'].mean()  # Default mean value
    }])
    
    # Make the prediction
    prediction = model.predict(input_data)
    
    # Return the predicted blood demand as a JSON response
    return jsonify({"PredictedBloodDemand": prediction[0]})

if __name__ == '__main__':
    app.run(debug=True)
