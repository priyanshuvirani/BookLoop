import { Link } from "react-router-dom";
import { assetUrl } from "../api";

export default function BookCard({ book }) {
  const cover = assetUrl(book.image);
  const status = book.status || "available";

  return (
    <Link to={`/books/${book._id}`} className="book-card">
      <div className="cover">
        {cover ? (
          <img src={cover} alt="" />
        ) : (
          <div className="cover-fallback" aria-hidden="true">
            <span>{book.title?.slice(0, 1) || "B"}</span>
            <small>{book.category || "Book"}</small>
          </div>
        )}
        <span className={`pill status ${status}`}>{status}</span>
        <span className="pill condition">{book.condition || "Good"}</span>
      </div>
      <div className="book-card-body">
        <p className="eyebrow">{book.category || "Uncategorized"}</p>
        <h3>{book.title}</h3>
        <p className="author">{book.author}</p>
        <p className="owner">
          <span className="owner-dot" aria-hidden="true" />
          Listed by {book.owner?.name || "a reader"}
        </p>
      </div>
    </Link>
  );
}
