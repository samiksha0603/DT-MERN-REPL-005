import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPass] = useState("");
  const [role, setRole] = useState("buyer");
  const nav = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();
    try {
      await API.post("/auth/signup", { name, email, password, role });
      alert("Registered. Please login.");
      nav("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Signup error");
    }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Signup</h2>
              <form onSubmit={handleSignup}>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    required
                    value={password}
                    onChange={(e) => setPass(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label me-3">Role:</label>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      value="buyer"
                      checked={role === "buyer"}
                      onChange={() => setRole("buyer")}
                    />
                    <label className="form-check-label">Buyer</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      value="seller"
                      checked={role === "seller"}
                      onChange={() => setRole("seller")}
                    />
                    <label className="form-check-label">Seller</label>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Signup
                </button>
              </form>

              <p className="text-center mt-3">
                Already have an account? <a href="/">Login</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
