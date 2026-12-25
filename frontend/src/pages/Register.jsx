import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getError } from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      await api.post("/api/auth/register", form);
      navigate("/login", { replace: true, state: { registered: true } });
    } catch (err) {
      setError(getError(err, "Could not register"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth card form" onSubmit={onSubmit}>
      <p className="eyebrow">Join the shelf</p>
      <h1>Create an account</h1>
      {error && <p className="banner error">{error}</p>}
      <label>
        Name
        <input name="name" value={form.name} onChange={onChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={onChange} required />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          minLength={6}
          value={form.password}
          onChange={onChange}
          required
        />
      </label>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Creating…" : "Register"}
      </button>
      <p className="muted">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
