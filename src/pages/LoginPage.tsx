import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./LoginPage.css";
import techBg from "../assets/circuit.jpg"; // ✅ background image

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validate = (): boolean => {
    const usernameRegex = /^[A-Za-z0-9]+$/;
    if (!usernameRegex.test(username)) {
      setError("❌ Username must contain only letters and numbers (no special characters).");
      return false;
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{6,}$/;
    if (!passwordRegex.test(password)) {
      setError(
        "❌ Password must include 1 uppercase letter, 1 number, 1 special character, and be at least 6 characters long."
      );
      return false;
    }

    setError("");
    return true;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      navigate("/dashboard");
    }
  };

  return (
    <div
      className="login-bg"
      style={{
        backgroundImage: `url(${techBg})`,
      }}
    >
      <div className="login-overlay">
        <div className="login-box">
          <h2>💻 Tech Portal Login</h2>
          <p className="subtitle">Welcome back! Please log in to continue.</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <p className="error">{error}</p>}

            <button type="submit" className="login-btn">
              Login
            </button>

            <div className="links">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>
          </form>

          <div className="instructions">
            <h4>🔹 Login Instructions</h4>
            <ul>
              <li>Username must contain only <strong>letters and numbers</strong>.</li>
              <li>Password must include:
                <ul>
                  <li>✅ One <strong>uppercase letter</strong></li>
                  <li>✅ One <strong>number</strong></li>
                  <li>✅ One <strong>special character</strong></li>
                  <li>✅ Minimum <strong>6 characters</strong></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
