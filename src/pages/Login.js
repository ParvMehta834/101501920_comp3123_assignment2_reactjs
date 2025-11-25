import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

const Login = () => {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { password };
      if (emailOrUsername.includes("@")) payload.email = emailOrUsername;
      else payload.username = emailOrUsername;

      const res = await axiosClient.post("/user/login", payload);
      localStorage.setItem("token", res.data.token);
      navigate("/employees");
    } 
    catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: "85vh" }}>
      <div className="card shadow-lg p-4" style={{ width: "450px", borderRadius: "12px" }}>
        <h2 className="text-center mb-4 fw-bold text-primary">Login</h2>

        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email or Username</label>
            <input
              type="text"
              className="form-control"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              placeholder="example@gmail.com"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              placeholder="********"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100 py-2 fw-bold" type="submit">
            Login
          </button>

          <p className="text-center mt-3">
            Don't have an account? <Link to="/signup" className="text-primary">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
