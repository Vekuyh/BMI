# Ex06 BMI Calculator
## Date: 08-12-2026 

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM
```
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import BMI from "./components/BMI";
import Result from "./components/Result";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
```
```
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
```
```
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
```
```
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
```


## OUTPUT
<img width="1908" height="951" alt="Screenshot 2026-12-08 120619" src="https://github.com/user-attachments/assets/604cda6c-72df-4c38-a0b3-eb870a3a8e42" />




## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.
