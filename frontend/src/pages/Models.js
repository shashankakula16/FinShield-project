import React, { useEffect, useState } from "react";
import API from "../services/api";

import ChartCard from "../components/ChartCard";
import AlertBox from "../components/AlertBox";

function Models() {

  // ================= STATES =================
  const [metrics, setMetrics] = useState(null);

  const [alert, setAlert] = useState({
    show: false,
    message: "",
    type: "info"
  });

  // ================= LOAD METRICS =================
  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const res = await API.get("/metrics");
      setMetrics(res.data.models);
    } catch {
      setAlert({
        show: true,
        message: "❌ Backend not connected",
        type: "error"
      });
    }
  };

  if (!metrics) {
    return <h2>Loading Model Data...</h2>;
  }

  // ================= LABELS =================
  const labels = Object.keys(metrics);

  // ================= CHART DATA =================

  const accuracyData = {
    labels,
    datasets: [{
      label: "Accuracy (%)",
      data: labels.map(m => metrics[m].accuracy * 100),
      backgroundColor: "#00ffcc"
    }]
  };

  const precisionData = {
    labels,
    datasets: [{
      label: "Precision (%)",
      data: labels.map(m => metrics[m].precision * 100),
      backgroundColor: "#3b82f6"
    }]
  };

  const recallData = {
    labels,
    datasets: [{
      label: "Recall (%)",
      data: labels.map(m => metrics[m].recall * 100),
      backgroundColor: "#f59e0b"
    }]
  };

  const f1Data = {
    labels,
    datasets: [{
      label: "F1 Score (%)",
      data: labels.map(m => metrics[m].f1 * 100),
      backgroundColor: "#ef4444"
    }]
  };

  const comparisonPie = {
    labels,
    datasets: [{
      data: labels.map(m => metrics[m].accuracy * 100),
      backgroundColor: [
        "#00ffcc",
        "#3b82f6",
        "#f59e0b",
        "#ef4444"
      ]
    }]
  };

  // ================= UI =================
  return (
    <div className="models-page">

      <AlertBox
        show={alert.show}
        message={alert.message}
        type={alert.type}
      />

      <h1 className="glow-title">🤖 Model Comparison Dashboard</h1>

      {/* ================= DESCRIPTION ================= */}
      <div className="glass">
        <p>
          This system compares multiple machine learning models trained on financial
          transaction data using SMOTE for imbalance handling.
          The models are evaluated using Accuracy, Precision, Recall and F1 Score.
        </p>
      </div>

      {/* ================= CHARTS ================= */}

      <div className="grid">

        <ChartCard
          title="Accuracy Comparison"
          type="bar"
          data={accuracyData}
        />

        <ChartCard
          title="Precision Comparison"
          type="bar"
          data={precisionData}
        />

      </div>

      <div className="grid">

        <ChartCard
          title="Recall Comparison"
          type="bar"
          data={recallData}
        />

        <ChartCard
          title="F1 Score Comparison"
          type="bar"
          data={f1Data}
        />

      </div>

      <ChartCard
        title="Overall Model Performance"
        type="doughnut"
        data={comparisonPie}
      />

      {/* ================= TABLE ================= */}
      <div className="glass">

        <h2>📊 Model Metrics Table</h2>

        <table>
          <thead>
            <tr>
              <th>Model</th>
              <th>Accuracy</th>
              <th>Precision</th>
              <th>Recall</th>
              <th>F1 Score</th>
            </tr>
          </thead>

          <tbody>
            {labels.map((model, i) => (
              <tr key={i}>
                <td>{model}</td>
                <td>{(metrics[model].accuracy * 100).toFixed(2)}%</td>
                <td>{(metrics[model].precision * 100).toFixed(2)}%</td>
                <td>{(metrics[model].recall * 100).toFixed(2)}%</td>
                <td>{(metrics[model].f1 * 100).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      {/* ================= INSIGHTS ================= */}
      <div className="glass">

        <h2>🧠 Insights</h2>

        <p>
          Random Forest and XGBoost models perform best due to their ensemble learning
          capabilities. SMOTE helps in handling class imbalance, improving recall and
          reducing false negatives in fraud detection.
        </p>

        <p>
          Logistic Regression provides baseline performance while Decision Trees offer
          interpretability. However, ensemble models outperform individual models in
          complex fraud detection scenarios.
        </p>

      </div>

    </div>
  );
}

export default Models;