import React from "react";

function RiskMeter({ score }) {

  // ================= COLOR LOGIC =================
  const getColor = () => {
    if (score < 30) return "#22c55e";   // Green
    if (score < 70) return "#facc15";   // Yellow
    return "#ef4444";                  // Red
  };

  // ================= LABEL =================
  const getLabel = () => {
    if (score < 30) return "Low Risk";
    if (score < 70) return "Medium Risk";
    return "High Risk";
  };

  return (
    <div className="risk-container">

      <h3>⚠️ Risk Score</h3>

      {/* BAR */}
      <div className="risk-bar">
        <div
          className="risk-fill"
          style={{
            width: `${score}%`,
            background: getColor(),
            transition: "0.5s"
          }}
        ></div>
      </div>

      {/* TEXT */}
      <p style={{ color: getColor(), fontWeight: "bold" }}>
        {score}% — {getLabel()}
      </p>

    </div>
  );
}

export default RiskMeter;