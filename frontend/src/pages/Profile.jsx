import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { updateUser } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api
      .get("/api/users/profile")
      .then((res) => {
        const user = res.data.user;
        setForm({
          name: user.name || "",
          email: user.email || "",
          phone: user.phone || "",
          address: user.address || "",
        });
        updateUser({ id: user._id, name: user.name, email: user.email });
      })
      .catch((err) => setError(getError(err, "Could not load your profile")));

    api
      .get("/api/users/history")
      .then((res) => setHistory(res.data.history || []))
      .catch(() => setHistory([]));
  }, [updateUser]);

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const res = await api.put("/api/users/profile", {
        name: form.name,
        phone: form.phone,
        address: form.address,
      });
      updateUser({
        id: res.data.user._id,
        name: res.data.user.name,
        email: res.data.user.email,
      });
      setNotice("Profile updated.");
    } catch (err) {
      setError(getError(err, "Could not update your profile"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="split profile">
      <form className="card form" onSubmit={onSubmit}>
        <p className="eyebrow">Account</p>
        <h1>My profile</h1>
        {notice && <p className="banner ok">{notice}</p>}
        {error && <p className="banner error">{error}</p>}
        <label>
          Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>
          Email
          <input name="email" value={form.email} disabled />
        </label>
        <label>
          Phone
          <input name="phone" value={form.phone} onChange={onChange} />
        </label>
        <label>
          Address
          <textarea name="address" rows="3" value={form.address} onChange={onChange} />
        </label>
        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Saving…" : "Save profile"}
        </button>
        <Link to="/reviews">See reviews about you</Link>
      </form>

      <section className="stack">
        <h2>Completed exchanges</h2>
        {history.length === 0 ? (
          <div className="empty">Completed swaps will show up here.</div>
        ) : (
          history.map((item) => (
            <article key={item._id} className="line card">
              <div>
                <strong>{item.book?.title}</strong>
                <p className="muted">
                  {item.requester?.name} → {item.owner?.name}
                </p>
              </div>
              <span className="pill status completed">completed</span>
            </article>
          ))
        )}
      </section>
    </div>
  );
}
