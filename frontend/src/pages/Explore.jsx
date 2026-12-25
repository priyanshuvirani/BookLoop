import { useEffect, useState } from "react";
import api, { getError } from "../api";
import { CATEGORIES } from "../constants";
import BookCard from "../components/BookCard";

export default function Explore() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState({ search: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    api
      .get("/api/books", { params: query })
      .then((res) => {
        if (active) setBooks(res.data.books || []);
      })
      .catch((err) => {
        if (active) setError(getError(err, "Could not load books"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [query]);

  const onSubmit = (event) => {
    event.preventDefault();
    setQuery({ search: search.trim(), category });
  };

  return (
    <div className="stack">
      <div className="section-head">
        <div>
          <p className="eyebrow">Explore</p>
          <h1>Books ready to swap</h1>
        </div>
      </div>

      <form className="filters" onSubmit={onSubmit}>
        <input
          type="search"
          placeholder="Search title or author"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button className="btn" type="submit">
          Search
        </button>
      </form>

      {error && <p className="banner error">{error}</p>}
      {loading ? (
        <p className="muted">Looking through the shelf…</p>
      ) : books.length === 0 ? (
        <div className="empty">No available books match that search.</div>
      ) : (
        <div className="grid books">
          {books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
