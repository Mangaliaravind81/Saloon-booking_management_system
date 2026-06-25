import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('username');
    navigate('/login', { replace: true });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/home" className="nav-brand" onClick={closeMenu}>
          ✂️ Instabookr
        </Link>

        {/* Desktop links */}
        <div className="nav-links desktop-nav">
          <Link to="/home">Home</Link>
          <Link to="/bookings">My Bookings</Link>
          <Link to="/notifications">Notifications</Link>
          <Link to="/profile">Profile</Link>
          <button className="btn btn-secondary btn-sm" onClick={handleLogout}>Logout</button>
        </div>

        {/* Hamburger button */}
        <button
          id="hamburger-btn"
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <Link to="/home" onClick={closeMenu}>🏠 Home</Link>
        <Link to="/bookings" onClick={closeMenu}>📋 My Bookings</Link>
        <Link to="/notifications" onClick={closeMenu}>🔔 Notifications</Link>
        <Link to="/profile" onClick={closeMenu}>👤 Profile</Link>
        <button className="btn btn-primary mobile-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Overlay */}
      {menuOpen && <div className="nav-overlay" onClick={closeMenu} />}
    </nav>
  );
}
