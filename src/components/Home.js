import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">
        <h1>BMI Calculator</h1>

        <p>
          Welcome to the Body Mass Index Calculator.
          Calculate your BMI using your height and weight.
        </p>

        <button onClick={() => navigate("/bmi")}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;