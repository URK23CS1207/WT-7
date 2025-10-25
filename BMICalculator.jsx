import React, { useState } from "react";
import "../style.css";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("");

  const calculateBMI = () => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("⚠️ Please enter valid height and weight!");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setColor("blue");
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      setStatus("Normal weight");
      setColor("green");
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      setStatus("Overweight");
      setColor("orange");
    } else {
      setStatus("Obese");
      setColor("red");
    }
  };

  return (
    <div className="container">
      <div className="bmi-card">
        <h1>BMI Calculator</h1>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder="Enter height in cm"
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="Enter weight in kg"
          />
        </div>

        <button onClick={calculateBMI}>Calculate BMI</button>

        {bmi && (
          <div className="result">
            <h2>Your BMI: {bmi}</h2>
            <h3 style={{ color: color }}>Status: {status}</h3>
          </div>
        )}
      </div>
    </div>
  );
}
