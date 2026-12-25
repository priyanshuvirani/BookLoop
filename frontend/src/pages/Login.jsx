import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api, { getError } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/api/auth/login", form);
      login(res.data);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setError(getError(err, "Login failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth card form" onSubmit={onSubmit}>
      <p className="eyebrow">Welcome back</p>
      <h1>Log in</h1>
      {error && <p className="banner error">{error}</p>}
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={onChange} required />
      </label>
      <label>
        Password
        <input name="password" type="password" value={form.password} onChange={onChange} required />
      </label>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Checking…" : "Log in"}
      </button>
      <p className="muted">
        New here? <Link to="/register">Create an account</Link>
      </p>
    </form>
  );
}
