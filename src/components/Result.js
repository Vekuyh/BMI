import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);

  const height = Number(params.get("height"));
  const weight = Number(params.get("weight"));

  if (
    !Number.isFinite(height) ||
    !Number.isFinite(weight) ||
    height <= 0 ||
    weight <= 0
  ) {
    return (
      <div className="container">
        <div className="card">
          <h2>Invalid BMI data</h2>
          <button onClick={() => navigate("/bmi")}>
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const bmi = weight / (height * height);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal Weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Your BMI Result</h1>

        <h2 className="bmi-value">
          {bmi.toFixed(2)}
        </h2>

        <h3>Category: {category}</h3>

        <p>Height: {height} meters</p>
        <p>Weight: {weight} kg</p>

        <button onClick={() => navigate("/bmi")}>
          Calculate Again
        </button>

        <button
          className="secondary"
          onClick={() => navigate("/")}
        >
          Home
        </button>
      </div>
    </div>
  );
}

export default Result;