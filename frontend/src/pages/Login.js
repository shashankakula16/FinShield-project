import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  // ================= STATE =================
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // ================= LOGIN FUNCTION =================
  const handleLogin = async () => {
    try {

      // ✅ VALIDATION
      if (!username || !password) {
        alert("⚠️ Please enter username and password");
        return;
      }

      // ✅ API CALL
      const res = await API.post("/login", {
        username,
        password
      });

      console.log("Login Response:", res.data);

      // ✅ STORE USER (IMPORTANT FOR AUTH)
      localStorage.setItem("user", res.data.user);
      localStorage.setItem("token", res.data.access_token);

      alert("✅ Login Successful");

      // ✅ REDIRECT
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert("❌ Login failed. Check backend or credentials.");
    }
  };

  // ================= UI =================
  return (
    <div className="auth-container">

      <div className="auth-box">

        <h2>🔐 Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

        <p>
          Don’t have an account?{" "}
          <span
            style={{ color: "#00ffcc", cursor: "pointer" }}
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;