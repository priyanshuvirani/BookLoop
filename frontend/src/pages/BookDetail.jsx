import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api, { assetUrl, getError } from "../api";
import { useAuth } from "../context/AuthContext";
import Stars from "../components/Stars";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAuth();
  const [book, setBook] = useState(null);
  const [ratings, setRatings] = useState(null);
  const [myBooks, setMyBooks] = useState([]);
  const [message, setMessage] = useState("");
  const [offeredBook, setOfferedBook] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    setNotice("");

    api
      .get(`/api/books/${id}`)
      .then(async (res) => {
        if (!active) return;
        const nextBook = res.data.book;
        setBook(nextBook);
        if (nextBook?.owner?._id) {
          const ratingRes = await api.get(`/api/ratings/${nextBook.owner._id}`);
          if (active) setRatings(ratingRes.data);
        }
      })
      .catch((err) => {
        if (active) setError(getError(err, "Book not found"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!isLoggedIn) return;
    api
      .get("/api/users/my-books")
      .then((res) => {
        setMyBooks((res.data.books || []).filter((item) => item.status === "available"));
      })
      .catch(() => setMyBooks([]));
  }, [isLoggedIn]);

  const sendRequest = async (event) => {
    event.preventDefault();
    setSending(true);
    setError("");
    setNotice("");
    try {
      await api.post("/api/exchanges", {
        bookId: book._id,
        offeredBook: offeredBook || undefined,
        message,
      });
      setNotice("Exchange request sent.");
      setMessage("");
      setOfferedBook("");
    } catch (err) {
      setError(getError(err, "Could not send the request"));
    } finally {
      setSending(false);
    }
  };

  if (loading) return <p className="muted">Opening this book…</p>;
  if (!book) return <p className="banner error">{error || "Book not found"}</p>;

  const mine = user && (book.owner?._id === user.id || book.owner === user.id);
  const cover = assetUrl(book.image);

  return (
    <div className="detail">
      <div className="detail-cover">
        {cover ? <img src={cover} alt="" /> : <div className="cover-fallback tall">{book.title.slice(0, 1)}</div>}
      </div>

      <div className="stack tight">
        <p className="eyebrow">{book.category}</p>
        <h1>{book.title}</h1>
        <p className="author large">{book.author}</p>
        <div className="row wrap">
          <span className="pill">{book.condition}</span>
          <span className={`pill status ${book.status}`}>{book.status}</span>
        </div>
        <p>{book.description || "No description yet."}</p>

        <div className="panel">
          <h2>Owner</h2>
          <p className="owner-name">{book.owner?.name}</p>
          {ratings && (
            <p className="muted">
              <Stars value={ratings.averageRating} /> {ratings.averageRating} · {ratings.totalRatings} review
              {ratings.totalRatings === 1 ? "" : "s"}
            </p>
          )}
          {isLoggedIn && (
            <p className="muted">
              {book.owner?.email}
              {book.owner?.phone ? ` · ${book.owner.phone}` : ""}
            </p>
          )}
          {book.owner?._id && (
            <Link to={`/reviews/${book.owner._id}`}>Read reviews</Link>
          )}
        </div>

        {notice && <p className="banner ok">{notice}</p>}
        {error && <p className="banner error">{error}</p>}

        {mine ? (
          <p className="muted">This is one of your books.</p>
        ) : book.status !== "available" ? (
          <p className="muted">This book is not available for a new request.</p>
        ) : !isLoggedIn ? (
          <button className="btn" type="button" onClick={() => navigate("/login", { state: { from: `/books/${id}` } })}>
            Log in to request this book
          </button>
        ) : (
          <form className="panel form" onSubmit={sendRequest}>
            <h2>Request an exchange</h2>
            <label>
              Offer one of your books
              <select value={offeredBook} onChange={(event) => setOfferedBook(event.target.value)}>
                <option value="">No book offered</option>
                {myBooks.map((item) => (
                  <option key={item._id} value={item._id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea
                rows="4"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Say where you can meet, or why you want this book."
              />
            </label>
            <button className="btn" type="submit" disabled={sending}>
              {sending ? "Sending…" : "Send request"}
            </button>
          </form>
        )}

        {ratings?.ratings?.length > 0 && (
          <div className="stack tight">
            <h2>What readers say</h2>
            {ratings.ratings.slice(0, 3).map((item) => (
              <article key={item._id} className="review">
                <Stars value={item.rating} />
                <p>{item.review || "No written review."}</p>
                <small>{item.reviewer?.name}</small>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
