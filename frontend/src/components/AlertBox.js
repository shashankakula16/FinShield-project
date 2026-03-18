import React, { useEffect, useState } from "react";

function AlertBox({ show, message, type = "info" }) {

  const [visible, setVisible] = useState(show);

  useEffect(() => {
    setVisible(show);

    if (show) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [show]);

  if (!visible) return null;

  // ================= STYLE BASED ON TYPE =================
  const getStyle = () => {
    switch (type) {
      case "success":
        return {
          background: "rgba(34,197,94,0.2)",
          border: "1px solid #22c55e",
          color: "#22c55e",
          boxShadow: "0 0 15px #22c55e"
        };
      case "error":
        return {
          background: "rgba(239,68,68,0.2)",
          border: "1px solid #ef4444",
          color: "#ef4444",
          boxShadow: "0 0 15px #ef4444"
        };
      case "warning":
        return {
          background: "rgba(250,204,21,0.2)",
          border: "1px solid #facc15",
          color: "#facc15",
          boxShadow: "0 0 15px #facc15"
        };
      default:
        return {
          background: "rgba(59,130,246,0.2)",
          border: "1px solid #3b82f6",
          color: "#3b82f6",
          boxShadow: "0 0 15px #3b82f6"
        };
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        padding: "15px 25px",
        borderRadius: "10px",
        fontWeight: "bold",
        zIndex: 9999,
        animation: "slideIn 0.5s ease",
        ...getStyle()
      }}
    >
      {message}
    </div>
  );
}

export default AlertBox;