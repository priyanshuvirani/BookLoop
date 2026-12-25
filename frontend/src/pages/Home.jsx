import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import BookCard from "../components/BookCard";

const steps = [
  {
    n: "01",
    title: "List what you can spare",
    text: "Title, condition, and a photo. Your book stays available until someone accepts.",
  },
  {
    n: "02",
    title: "Ask for a swap",
    text: "Request a book and, if you want, offer one of yours in return.",
  },
  {
    n: "03",
    title: "Finish and review",
    text: "Mark the exchange complete, then rate the owner so the next reader knows.",
  },
];

export default function Home() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    let active = true;
    api
      .get("/api/books")
      .then((res) => {
        if (active) setBooks((res.data.books || []).slice(0, 4));
      })
      .catch(() => {
        if (active) setBooks([]);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A neighborhood bookshelf</p>
          <h1>Trade the books on your shelf for the ones still missing.</h1>
          <p className="lede">
            List a book, request a swap, and leave a note for the reader who owned it.
            BookLoop keeps the exchange between the two of you.
          </p>
          <div className="row wrap">
            <Link to="/explore" className="btn">
              Browse books
            </Link>
            <Link to="/add-book" className="btn ghost">
              List a book
            </Link>
          </div>
          <ul className="hero-points">
            <li>Free listings</li>
            <li>Direct swaps</li>
            <li>Reader reviews</li>
          </ul>
        </div>
        <div className="hero-panel" aria-hidden="true">
          <div className="shelf">
            <div className="spine one">
              <span>Fiction</span>
              <small>Vol. 04</small>
            </div>
            <div className="spine two">
              <span>Essays</span>
              <small>Collected</small>
            </div>
            <div className="spine three">
              <span>Poetry</span>
              <small>New</small>
            </div>
          </div>
          <div className="hero-note">
            <p>Open a book. Offer yours. Close the loop.</p>
            <span>Nearby readers, one shelf</span>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="Why BookLoop">
        <article>
          <span className="highlight-mark">01</span>
          <h3>Your shelf, visible</h3>
          <p>A clear listing with condition, category, and a cover so the right reader finds it.</p>
        </article>
        <article>
          <span className="highlight-mark">02</span>
          <h3>Requests you control</h3>
          <p>Accept, decline, or complete a swap. Nothing moves until both of you agree.</p>
        </article>
        <article>
          <span className="highlight-mark">03</span>
          <h3>Trust after the trade</h3>
          <p>Reviews stay attached to the reader, so the next exchange starts with context.</p>
        </article>
      </section>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">On the shelf</p>
            <h2>Fresh listings</h2>
          </div>
          <Link to="/explore" className="text-link">
            See all books
          </Link>
        </div>
        {books.length === 0 ? (
          <div className="empty">
            <strong>The shelf is quiet.</strong>
            <p>No books are listed yet. Start it by adding one of yours.</p>
            <Link to="/add-book" className="btn">
              List a book
            </Link>
          </div>
        ) : (
          <div className="grid books">
            {books.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        )}
      </section>

      <section className="steps" id="how-it-works">
        <div className="section-head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>Three steps, then the book changes hands.</h2>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article key={step.n}>
              <span>{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div>
          <p className="eyebrow light">Ready when you are</p>
          <h2>Put a finished book back into circulation.</h2>
        </div>
        <div className="row wrap">
          <Link to="/register" className="btn light">
            Create account
          </Link>
          <Link to="/explore" className="btn ghost light">
            Browse first
          </Link>
        </div>
      </section>
    </div>
  );
}
