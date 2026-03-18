import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

import AlertBox from "../components/AlertBox";

function Register() {

  const navigate = useNavigate();

  // ================= STATES =================
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [alert, setAlert] = useState({
    show: false,
    message: "",
    type: "info"
  });

  // ================= REGISTER =================
  const handleRegister = async () => {
    try {
      await API.post("/register", {
        username,
        password
      });

      setAlert({
        show: true,
        message: "✅ Registration Successful",
        type: "success"
      });

      // REDIRECT TO LOGIN
      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      let msg = "❌ Registration Failed";

      if (err.response?.data?.error) {
        msg = err.response.data.error;
      }

      setAlert({
        show: true,
        message: msg,
        type: "error"
      });
    }
  };

  // ================= UI =================
  return (
    <div className="auth-container">

      <AlertBox
        show={alert.show}
        message={alert.message}
        type={alert.type}
      />

      <div className="auth-box">

        <h2>📝 Register</h2>

        <input
          type="text"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleRegister}>
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;