import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import "../../Styles/marketing.css";

const links = [
  ["/", "Home"],
  ["/features", "Features"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/app", "Open app"],
];

const Layout = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [pathname]);

  return (
    <div className="site">
      <header className="nav">
        <div className="wrap nav-in">
          <Link to="/" className="logo">
            <span className="logo-mark">T</span>TaskFlow
          </Link>
          <button className="burger" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            {open ? "✕" : "☰"}
          </button>
          <nav className={`menu ${open ? "open" : ""}`}>
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>
            ))}
            <Link to="/login" className="btn btn-ghost">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up free</Link>
          </nav>
        </div>
      </header>

      <main><Outlet /></main>

      <footer className="footer">
        <div className="wrap footer-in">
          <div>
            <Link to="/" className="logo"><span className="logo-mark">T</span>TaskFlow</Link>
            <p className="muted">Plan, track and finish your work.</p>
          </div>
          <div className="footer-links">
            {links.map(([to, label]) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </div>
        </div>
        <p className="wrap copy">© {new Date().getFullYear()} TaskFlow. Built with React.</p>
      </footer>
    </div>
  );
};

export default Layout;