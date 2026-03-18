import React, { useState, useEffect } from "react";
import API from "../services/api";

import RiskMeter from "../components/RiskMeter";
import StatsCard from "../components/StatsCard";
import ChartCard from "../components/ChartCard";
import AlertBox from "../components/AlertBox";

import siren from "../assets/siren.mp3";

// ================= MAP DATA =================
const cities = [
  { name: "New York", x: 20, y: 40 },
  { name: "London", x: 45, y: 30 },
  { name: "India", x: 70, y: 50 },
  { name: "Tokyo", x: 85, y: 35 },
  { name: "Sydney", x: 90, y: 75 }
];

function Dashboard() {

  // ================= STATES =================
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [risk, setRisk] = useState(0);

  const [alert, setAlert] = useState({
    show: false,
    message: "",
    type: "info"
  });

  // ================= LOAD HISTORY =================
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await API.get("/history");
      setTransactions(res.data);
    } catch {
      console.log("History load failed");
    }
  };

  // ================= FRAUD DETECTION =================
  const detectFraud = async () => {
    try {
      const res = await API.post("/predict", {
        amount: parseFloat(amount)
      });

      const data = res.data;

      setResult(data);
      setRisk(data.risk);
      setTransactions(prev => [data, ...prev]);

      if (data.final === 1) {
        setAlert({
          show: true,
          message: "🚨 Fraud Detected!",
          type: "error"
        });

        const audio = new Audio(siren);
        audio.play();
      } else {
        setAlert({
          show: true,
          message: "✅ Safe Transaction",
          type: "success"
        });
      }

    } catch {
      setAlert({
        show: true,
        message: "❌ Backend not connected",
        type: "error"
      });
    }
  };

  // ================= DATA =================
  const fraudCount = transactions.filter(t => t.final === 1).length;
  const safeCount = transactions.filter(t => t.final === 0).length;

  const pieData = {
    labels: ["Safe", "Fraud"],
    datasets: [{
      data: [safeCount, fraudCount],
      backgroundColor: ["#22c55e", "#ef4444"]
    }]
  };

  const barData = {
    labels: ["Random Forest", "XGBoost"],
    datasets: [{
      label: "Prediction",
      data: [result?.rf || 0, result?.xgb || 0],
      backgroundColor: ["#3b82f6", "#f59e0b"]
    }]
  };

  const lineData = {
    labels: transactions.map((_, i) => i + 1),
    datasets: [{
      label: "Risk Trend",
      data: transactions.map(t => t.risk || 0),
      borderColor: "#00ffcc"
    }]
  };

  // ================= UI =================
  return (
    <div className="dashboard">

      {/* ALERT */}
      <AlertBox show={alert.show} message={alert.message} type={alert.type} />

      <h1 className="glow-title">🛰️ FinShield SOC Dashboard</h1>

      {/* ================= INPUT ================= */}
      <div className="glass">
        <h2>💳 Transaction Input</h2>

        <input
          type="number"
          placeholder="Enter Amount"
          onChange={(e) => setAmount(e.target.value)}
        />

        <button onClick={detectFraud}>
          Analyze Transaction
        </button>
      </div>

      {/* ================= RESULT ================= */}
      {result && (
        <div className="glass">

          <h2>{result.status}</h2>

          <RiskMeter score={risk} />

          <div className="grid">

            <StatsCard
              title="Risk Score"
              value={`${risk}%`}
              icon="⚠️"
              color="#facc15"
            />

            <StatsCard
              title="Location"
              value={result.location}
              icon="🌍"
              color="#00ffcc"
            />

            <StatsCard
              title="Time"
              value={result.time}
              icon="⏰"
              color="#3b82f6"
            />

          </div>

        </div>
      )}

      {/* ================= CHARTS ================= */}
      <div className="grid">

        <ChartCard
          title="Fraud Distribution"
          type="pie"
          data={pieData}
        />

        <ChartCard
          title="Model Output"
          type="bar"
          data={barData}
        />

      </div>

      <ChartCard
        title="Risk Trend"
        type="line"
        data={lineData}
      />

      {/* ================= MAP ================= */}
      <div className="glass">

        <h2>🌍 Cyber Attack Map</h2>

        <div className="map-container">

          {cities.map((city, i) => (
            <div
              key={i}
              className="map-dot"
              style={{
                left: `${city.x}%`,
                top: `${city.y}%`
              }}
            ></div>
          ))}

        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="glass">

        <h2>📋 Live Transactions</h2>

        <table>
          <thead>
            <tr>
              <th>Amount</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Location</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t, i) => (
              <tr key={i}>
                <td>{t.amount}</td>
                <td>{t.status}</td>
                <td>{t.risk}%</td>
                <td>{t.location}</td>
                <td>{t.time}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;