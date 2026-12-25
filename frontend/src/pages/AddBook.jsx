import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getError } from "../api";
import { CATEGORIES, CONDITIONS } from "../constants";

const empty = {
  title: "",
  author: "",
  category: "Fiction",
  condition: "Good",
  description: "",
};

export default function AddBook() {
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (image) body.append("image", image);

    try {
      const res = await api.post("/api/books", body);
      navigate(`/books/${res.data.book._id}`);
    } catch (err) {
      setError(getError(err, "Could not add the book"));
      setLoading(false);
    }
  };

  return (
    <form className="card form narrow" onSubmit={onSubmit}>
      <p className="eyebrow">New listing</p>
      <h1>Add a book</h1>
      {error && <p className="banner error">{error}</p>}
      <label>
        Title
        <input name="title" value={form.title} onChange={onChange} required />
      </label>
      <label>
        Author
        <input name="author" value={form.author} onChange={onChange} required />
      </label>
      <div className="split fields">
        <label>
          Category
          <select name="category" value={form.category} onChange={onChange}>
            {CATEGORIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Condition
          <select name="condition" value={form.condition} onChange={onChange}>
            {CONDITIONS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Description
        <textarea name="description" rows="4" value={form.description} onChange={onChange} />
      </label>
      <label>
        Cover image
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => setImage(event.target.files?.[0] || null)}
        />
      </label>
      <button className="btn" type="submit" disabled={loading}>
        {loading ? "Saving…" : "Publish book"}
      </button>
    </form>
  );
}
