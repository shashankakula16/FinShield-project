import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

/* ===============================
   CHART.JS FULL REGISTRATION
   (Fixes ALL chart errors)
================================ */

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";

// Register everything (IMPORTANT)
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Title
);

/* ===============================
   ROOT RENDER
================================ */

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>);