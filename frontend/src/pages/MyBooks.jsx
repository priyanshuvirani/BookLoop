import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { assetUrl, getError } from "../api";

export default function MyBooks() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = () => {
    api
      .get("/api/users/my-books")
      .then((res) => setBooks(res.data.books || []))
      .catch((err) => setError(getError(err, "Could not load your books")));
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (id) => {
    setError("");
    setNotice("");
    try {
      await api.delete(`/api/books/${id}`);
      setNotice("Book deleted.");
      load();
    } catch (err) {
      setError(getError(err, "Could not delete this book"));
    }
  };

  return (
    <div className="stack">
      <div className="section-head">
        <div>
          <p className="eyebrow">Library</p>
          <h1>My books</h1>
        </div>
        <Link to="/add-book" className="btn">
          Add a book
        </Link>
      </div>
      {notice && <p className="banner ok">{notice}</p>}
      {error && <p className="banner error">{error}</p>}
      {books.length === 0 ? (
        <div className="empty">Your shelf is empty. Add a book other readers can request.</div>
      ) : (
        <div className="list">
          {books.map((book) => (
            <article key={book._id} className="line card">
              <div className="thumb">
                {book.image ? <img src={assetUrl(book.image)} alt="" /> : <span>{book.title.slice(0, 1)}</span>}
              </div>
              <div className="grow">
                <Link to={`/books/${book._id}`}>
                  <strong>{book.title}</strong>
                </Link>
                <p className="muted">
                  {book.author} · {book.category} · {book.condition}
                </p>
              </div>
              <span className={`pill status ${book.status}`}>{book.status}</span>
              {book.status === "available" && (
                <button className="btn danger" type="button" onClick={() => remove(book._id)}>
                  Delete
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
