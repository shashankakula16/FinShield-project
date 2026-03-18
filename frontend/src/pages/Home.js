import React from "react";

function Home() {
  return (
    <div className="home-container">

      {/* ================= HERO ================= */}
      <section className="hero-section">
        <h1 className="glow-title">🛡️ FinShield Enterprise</h1>
        <p className="hero-sub">
          AI-powered Cyber Fraud Detection & Risk Intelligence Platform
        </p>

        <div className="hero-buttons">
          <a href="/dashboard">
            <button className="btn-primary">Go to Dashboard</button>
          </a>
          <a href="/models">
            <button className="btn-secondary">View Models</button>
          </a>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="features-grid">

        <div className="feature-card">
          <h3>🔐 Secure Authentication</h3>
          <p>
            Multi-layer authentication system with JWT security ensuring safe user access.
          </p>
        </div>

        <div className="feature-card">
          <h3>🤖 AI Fraud Detection</h3>
          <p>
            Detects fraudulent transactions using advanced machine learning models like Random Forest and XGBoost.
          </p>
        </div>

        <div className="feature-card">
          <h3>⚡ Real-Time Monitoring</h3>
          <p>
            Live tracking of transactions with instant fraud alerts and intelligent risk scoring.
          </p>
        </div>

        <div className="feature-card">
          <h3>🌍 Geo Intelligence</h3>
          <p>
            Simulated geo-location tracking for fraud detection across regions.
          </p>
        </div>

      </section>

      {/* ================= AWARENESS ================= */}
      <section className="info-section">

        <h2>🚨 Fraud Awareness</h2>

        <div className="info-grid">

          <div className="info-box">
            <h4>Phishing Attacks</h4>
            <p>
              Fraudsters trick users into revealing sensitive information through fake emails or websites.
            </p>
          </div>

          <div className="info-box">
            <h4>Transaction Fraud</h4>
            <p>
              Unauthorized transactions using stolen banking credentials or compromised systems.
            </p>
          </div>

          <div className="info-box">
            <h4>Identity Theft</h4>
            <p>
              Criminals use personal identity data to perform illegal financial activities.
            </p>
          </div>

          <div className="info-box">
            <h4>Card Skimming</h4>
            <p>
              Attackers capture card details using hidden devices during transactions.
            </p>
          </div>

        </div>

      </section>

      {/* ================= SYSTEM OVERVIEW ================= */}
      <section className="overview-section">

        <h2>⚙️ System Overview</h2>

        <div className="overview-grid">

          <div className="overview-card">
            <h4>🔍 Data Processing</h4>
            <p>
              Handles large-scale financial transaction data and prepares it using preprocessing techniques.
            </p>
          </div>

          <div className="overview-card">
            <h4>⚖️ SMOTE Balancing</h4>
            <p>
              Addresses class imbalance in fraud datasets for better model performance.
            </p>
          </div>

          <div className="overview-card">
            <h4>📊 Model Comparison</h4>
            <p>
              Compares Logistic Regression, Decision Tree, Random Forest, and XGBoost.
            </p>
          </div>

          <div className="overview-card">
            <h4>🚀 Hybrid Decision</h4>
            <p>
              Combines AI predictions with rule-based logic for accurate fraud detection.
            </p>
          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <p>© 2026 FinShield Enterprise | Cyber Defense Platform</p>
      </footer>

    </div>
  );
}

export default Home;