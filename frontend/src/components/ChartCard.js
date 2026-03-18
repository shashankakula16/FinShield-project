import React from "react";
import {
  Bar,
  Line,
  Pie,
  Doughnut
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

// ================= REGISTER CHART.JS (IMPORTANT FIX) =================
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Tooltip,
  Legend
);

function ChartCard({ title, type = "bar", data }) {

  // ================= SELECT CHART TYPE =================
  const renderChart = () => {
    switch (type) {
      case "line":
        return <Line data={data} />;
      case "pie":
        return <Pie data={data} />;
      case "doughnut":
        return <Doughnut data={data} />;
      default:
        return <Bar data={data} />;
    }
  };

  return (
    <div className="chart-card">

      {/* TITLE */}
      <h3>{title}</h3>

      {/* CHART */}
      <div className="chart-container">
        {renderChart()}
      </div>

    </div>
  );
}

export default ChartCard;