import React from "react";
// import Navbar from "../components/Navbar";

import "./athlete.css";
import { useNavigate } from "react-router-dom";
// import Footer from "../components/Footer";

const Athletedashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      <div className="athlete-container">
        <div className="top-bar">
          <h1>Athlete Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Summary Cards */}
        <div className="athlete-cards">
          <div className="card blue">
            <h3>Today's Workout</h3>
            <p>Strength Training</p>
          </div>
          <div className="card green">
            <h3>Progress</h3>
            <p>75% Completed</p>
          </div>
          <div className="card orange">
            <h3>Next Session</h3>
            <p>Endurance Drills</p>
          </div>
          <div className="card purple">
            <h3>Feedback</h3>
            <p>2 Pending</p>
          </div>
        </div>

        {/* Main Sections */}
        <div className="athlete-main">
          {/* Training Plan */}
          <div className="box">
            <h2>My Training Plan</h2>
            <ul>
              <li>Strength Training – Ends: July 10</li>
              <li>Cardio Workout – Ends: June 25</li>
            </ul>
          </div>

          {/* Workout Log */}
          <div className="box">
            <h2>Workout Log</h2>
            <ul>
              <li>June 20 – Running (10 mins)</li>
              <li>June 19 – Weight Lifting</li>
            </ul>
          </div>

          {/* Feedback Form */}
          <div className="box">
            <h2>Submit Feedback</h2>

            <label>Training Difficulty</label>
            <select>
              <option>Easy</option>
              <option>Normal</option>
              <option>Hard</option>
            </select>

            <label>Fatigue Level</label>
            <input type="range" min="0" max="10" />

            <button className="submit-btn">Submit</button>
          </div>
        </div>
      </div>

      {/* <Footer /> */}
    </>
  );
};

export default Athletedashboard;
