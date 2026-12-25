import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const accountLinks = [
  { to: "/dashboard", label: "Overview" },
  { to: "/my-books", label: "My books" },
  { to: "/add-book", label: "Add a book" },
  { to: "/exchanges", label: "Exchanges" },
  { to: "/profile", label: "Profile" },
  { to: "/reviews", label: "Reviews" },
];

function initials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "BL";
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function Layout() {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="shell">
      <header className="site-header">
        <div className="container bar">
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>

          <NavLink to="/" className="brand" end>
            <span className="mark" aria-hidden="true">
              BL
            </span>
            <span className="brand-copy">
              <strong>BookLoop</strong>
              <small>Reader to reader</small>
            </span>
          </NavLink>

          <nav className={open ? "nav open" : "nav"}>
            <NavLink to="/explore">Browse</NavLink>
            <a href="/#how-it-works">How it works</a>
            {isLoggedIn ? (
              accountLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className="nav-account">
                  {link.label}
                </NavLink>
              ))
            ) : (
              <NavLink to="/login" className="nav-mobile-only">
                Log in
              </NavLink>
            )}
          </nav>

          <div className="nav-actions">
            {isLoggedIn ? (
              <>
                <span className="who">
                  <span className="avatar" aria-hidden="true">
                    {initials(user?.name)}
                  </span>
                  {user?.name}
                </span>
                <button type="button" className="btn ghost" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn ghost login-link">
                  Log in
                </NavLink>
                <NavLink to="/register" className="btn">
                  Create account
                </NavLink>
              </>
            )}
          </div>
        </div>

        {isLoggedIn && (
          <div className="account-bar">
            <div className="container">
              {accountLinks.map((link) => (
                <NavLink key={link.to} to={link.to}>
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <span className="mark" aria-hidden="true">
              BL
            </span>
            <div>
              <strong>BookLoop</strong>
              <p>A place to list a finished book and trade it with another reader.</p>
            </div>
          </div>
          <div>
            <p className="footer-label">Browse</p>
            <NavLink to="/explore">Available books</NavLink>
            <NavLink to="/add-book">List a book</NavLink>
          </div>
          <div>
            <p className="footer-label">Account</p>
            <NavLink to="/login">Log in</NavLink>
            <NavLink to="/register">Create account</NavLink>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </div>
        </div>
        <div className="container footer-note">© {new Date().getFullYear()} BookLoop. Books stay with the people who read them.</div>
      </footer>
    </div>
  );
}
