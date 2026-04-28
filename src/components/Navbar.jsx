import { Link, useLocation } from "react-router-dom";

function Navbar({ searchQuery, onSearchChange }) {
  const location = useLocation();

  const links = [
    { label: "Explore", to: "/explore" },
    { label: "Holdings", to: "/holdings" },
    { label: "Watchlist", to: "/watchlist" },
    { label: "Info", to: "/info" },
    { label: "News", to: "/news" }
  ];

  return (
    <header className="navbar">
      <div className="navbar-left">
        <Link to="/explore" className="brand">
          <span className="brand-stock">Stock</span>
          <span className="brand-hive">-Hive</span>
        </Link>
      </div>

      <div className="navbar-center">
        <div className="search-shell">
          <span className="search-icon" aria-hidden="true">
            &#128269;
          </span>
          <input
            type="text"
            placeholder="Search stocks..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="navbar-right">
        <nav className="nav-links">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={location.pathname === link.to ? "nav-link active" : "nav-link"}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button type="button" className="mail-btn">
          Mail
          <span className="mail-tooltip">NEWSLETTER</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;
