import React, { useState } from 'react';
import '../styles/Demand.css';
import axios from "axios";

const Demand = () => {
  const [date, setDate] = useState('');
  const [population, setPopulation] = useState('');
  const [predictedDemand, setPredictedDemand] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDateChange = (e) => {
    setDate(e.target.value);
    setError('');
    setPredictedDemand(null);
  };

  const handlePopulationChange = (e) => {
    setPopulation(e.target.value);
    setError('');
    setPredictedDemand(null);
  };

  const fetchDemandPrediction = async () => {
    if (!date || !population) {
      setError('Please enter both Date and Population.');
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post('http://localhost:5000/predict', {
        Date: date,
        Population: population,
      });
      setPredictedDemand(response.data.PredictedBloodDemand);
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="demand-container">
      <h2>Predict Blood Demand</h2>
      <input
        type="date"
        placeholder="Select Date"
        value={date}
        onChange={handleDateChange}
      />
      <input
        type="number"
        placeholder="Enter Population"
        value={population}
        onChange={handlePopulationChange}
      />
      <button onClick={fetchDemandPrediction}>Get Predicted Demand</button>

      {loading && (
        <div className="falling-drops-container">
          <div className="blood-drop">🩸</div>
          <div className="blood-drop">🩸</div>
          <div className="blood-drop">🩸</div>
        </div>
      )}

      {error && <p>{error}</p>}

      {predictedDemand !== null && (
        <div className="prediction-result">
          <h3>Predicted Blood Demand: {predictedDemand.toFixed(2)} units</h3>
        </div>
      )}
    </div>
  );
};

export default Demand;
