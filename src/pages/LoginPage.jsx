import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const savedEmail = localStorage.getItem("userEmail");
    const savedPassword = localStorage.getItem("userPassword");

    if (email !== savedEmail || password !== savedPassword) {
      setError("Invalid email or password");
      return;
    }

    setError("");
    setLoading(true);
    setTimeout(() => {
      navigate("/explore");
    }, 2000);
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <h1>Welcome to Stock-Hive</h1>
          <p className="subtle">Sign up or log in to continue</p>
        </div>

        <div className="auth-form">
          <input
            type="email"
            placeholder="Enter your email"
            className="auth-input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <input
            type="password"
            placeholder="Create a password"
            className="auth-input"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        {error ? <p className="auth-error">{error}</p> : null}

        <button type="button" className="auth-btn" onClick={handleLogin} disabled={loading}>
          {loading ? <span className="auth-spinner" /> : "Login"}
        </button>

        <p className="auth-switch">
          Need an account? <Link to="/">Sign up</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;
