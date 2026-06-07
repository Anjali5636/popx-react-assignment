import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <div className="login-page">

        <div className="login-heading">
          Signin to your <br />
          PopX account
        </div>

        <p className="login-text">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter email address"
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
          />
        </div>

        <button
          className="login-submit-btn"
          onClick={() => navigate("/account")}
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;