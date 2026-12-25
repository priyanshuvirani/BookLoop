import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getError } from "../api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get("/api/users/my-books"),
      api.get("/api/exchanges/my-requests"),
      api.get("/api/users/history"),
    ])
      .then(([bookRes, requestRes, historyRes]) => {
        if (!active) return;
        setBooks(bookRes.data.books || []);
        setRequests(requestRes.data.requests || []);
        setHistory(historyRes.data.history || []);
      })
      .catch((err) => {
        if (active) setError(getError(err, "Could not load your dashboard"));
      });
    return () => {
      active = false;
    };
  }, []);

  const incomingPending = requests.filter(
    (item) => item.owner?._id === user?.id && item.status === "pending"
  ).length;
  const available = books.filter((item) => item.status === "available").length;

  return (
    <div className="stack">
      <div>
        <p className="eyebrow">Dashboard</p>
        <h1>Hello, {user?.name?.split(" ")[0] || "reader"}</h1>
      </div>
      {error && <p className="banner error">{error}</p>}

      <div className="stats">
        <article>
          <strong>{books.length}</strong>
          <span>Books listed</span>
        </article>
        <article>
          <strong>{available}</strong>
          <span>Still available</span>
        </article>
        <article>
          <strong>{incomingPending}</strong>
          <span>Requests waiting</span>
        </article>
        <article>
          <strong>{history.length}</strong>
          <span>Completed swaps</span>
        </article>
      </div>

      <div className="split">
        <section className="panel">
          <div className="section-head">
            <h2>Your books</h2>
            <Link to="/my-books">Manage</Link>
          </div>
          {books.slice(0, 4).map((book) => (
            <div key={book._id} className="line">
              <div>
                <strong>{book.title}</strong>
                <p className="muted">{book.author}</p>
              </div>
              <span className={`pill status ${book.status}`}>{book.status}</span>
            </div>
          ))}
          {books.length === 0 && <p className="muted">You have not listed a book yet.</p>}
        </section>

        <section className="panel">
          <div className="section-head">
            <h2>Recent exchanges</h2>
            <Link to="/exchanges">Open</Link>
          </div>
          {requests.slice(0, 4).map((item) => (
            <div key={item._id} className="line">
              <div>
                <strong>{item.book?.title || "Book"}</strong>
                <p className="muted">{item.status}</p>
              </div>
            </div>
          ))}
          {requests.length === 0 && <p className="muted">No exchange requests yet.</p>}
        </section>
      </div>
    </div>
  );
}
