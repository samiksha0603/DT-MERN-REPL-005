import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { API, parseJwt } from "../api";


export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const nav = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      const { token, role } = res.data;
      if (!token) return alert("Login failed");

      localStorage.setItem("token", token);
      localStorage.setItem("role", role || "buyer");

      const payload = parseJwt(token);
      if (payload && payload.id) localStorage.setItem("uid", payload.id);

      alert("Logged in");
      nav("/dashboard");
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Login error");
    }
  }

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ maxWidth: "400px", width: "100%" }}>
        <h2 className="text-center mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
              value={password}
              onChange={e => setPass(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
        <p className="mt-3 text-center">
          No account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}
