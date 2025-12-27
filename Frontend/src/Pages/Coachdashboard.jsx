import React from "react";
import { useNavigate } from "react-router-dom";
import "./coach.css";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { week: "Week 1", performance: 60 },
  { week: "Week 2", performance: 70 },
  { week: "Week 3", performance: 68 },
  { week: "Week 4", performance: 80 },
  { week: "Week 5", performance: 90 },
];

const Coachdashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };
  return (
    <div className="coach-container">
      <div className="top-bar">
        <h1>Coach Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="coach-cards">
        <div className="coach-card blue">
          My Athletes
          <br />
          <span>25</span>
        </div>
        <div className="coach-card green">
          Active Plans
          <br />
          <span>10</span>
        </div>
        <div className="coach-card orange">
          Feedbacks
          <br />
          <span>45</span>
        </div>
        <div className="coach-card purple">
          Sessions
          <br />
          <span>3</span>
        </div>
      </div>

      <div className="coach-main">
        {/* Athlete List */}
        <div className="athlete-list">
          <h2>My Athletes</h2>
          <ul>
            <li>Alex Johnson</li>
            <li>Sara Lee</li>
            <li>David Kim</li>
            <li>Ravi Kumar</li>
          </ul>
        </div>

        {/* Progress Chart */}
        <div className="chart-box">
          <h2>Training Progress</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="performance" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Coachdashboard;
