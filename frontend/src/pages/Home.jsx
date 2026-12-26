import { Link } from "react-router-dom";

// Replace this URL with your own image, or drop a file in /public
const BOOK_STACK_IMG =
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80";

export default function Home() {
  return (
    <div className="home">
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Reader to reader</p>
          <h1>
            Pass a book on.<br />
            Get a story back.
          </h1>
          <p className="lede">
            BookLoop is a friendly shelf where finished books find their next reader.
            List what you've read, browse what others have loved, and trade —
            no money, no middlemen, just stories moving forward.
          </p>
          <div className="hero-actions">
            <Link to="/explore" className="btn btn-lg">Browse the shelf</Link>
            <Link to="/register" className="btn ghost btn-lg">List a book</Link>
          </div>
          <ul className="hero-points">
            <li>Free to trade</li>
            <li>No fees, ever</li>
            <li>Real readers</li>
          </ul>
        </div>

        {/* ---------- BOOK STACK VISUAL ---------- */}
        <div className="hero-visual">
          <img
            className="hero-image"
            src={BOOK_STACK_IMG}
            alt="A stack of well-loved books"
            loading="eager"
            onError={(e) => {
              e.currentTarget.style.display = "none";
              e.currentTarget.parentElement.classList.add("image-fallback");
            }}
          />
          <div className="hero-badge">
            <strong>2,400+</strong>
            <span>books in circulation</span>
          </div>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section id="how-it-works" className="how">
        <div className="section-head">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>Three steps, one good read</h2>
          </div>
        </div>
        <div className="steps-grid">
          <article className="step">
            <span className="step-num">1</span>
            <h3>List a book</h3>
            <p>Add the title, a photo, and a quick note on its condition. That's it.</p>
          </article>
          <article className="step">
            <span className="step-num">2</span>
            <h3>Make an offer</h3>
            <p>Found something you like? Offer one of your books in return.</p>
          </article>
          <article className="step">
            <span className="step-num">3</span>
            <h3>Swap & review</h3>
            <p>Meet up or post it. Once it's exchanged, leave a review for the reader.</p>
          </article>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta-band">
        <div>
          <p className="eyebrow light">Ready when you are</p>
          <h2>Your shelf has a story to tell.</h2>
        </div>
        <Link to="/register" className="btn light btn-lg">Create your account</Link>
      </section>
    </div>
  );
}