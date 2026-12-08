import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("cm");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || !Number.isFinite(h) ||
        !Number.isFinite(w) || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      return;
    }

    const heightInMeters = unit === "cm" ? h / 100 : h;

    if (heightInMeters < 0.5 || heightInMeters > 2.7 ||
        w > 500) {
      setError("Please enter realistic height and weight values.");
      return;
    }

    navigate(
      `/result?height=${heightInMeters}&weight=${w}`
    );
  };

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>

        <form onSubmit={calculateBMI}>

          <label>Height</label>
          <input
            type="number"
            step="any"
            placeholder="Enter height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
          >
            <option value="cm">Centimeters (cm)</option>
            <option value="m">Meters (m)</option>
          </select>

          <label>Weight (kg)</label>
          <input
            type="number"
            step="any"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            Calculate BMI
          </button>

        </form>
      </div>
    </div>
  );
}

export default BMI;