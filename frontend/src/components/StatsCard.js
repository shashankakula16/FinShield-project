import React from "react";

function StatsCard({ title, value, icon, color }) {
  return (
    <div
      className="stats-card"
      style={{
        borderLeft: `5px solid ${color}`,
        boxShadow: `0 0 10px ${color}55`
      }}
    >

      {/* ICON */}
      <div className="stats-icon" style={{ color }}>
        {icon}
      </div>

      {/* CONTENT */}
      <div className="stats-content">
        <h4>{title}</h4>
        <h2>{value}</h2>
      </div>

    </div>
  );
}

export default StatsCard;