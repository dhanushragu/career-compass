import "./Navbar.css";
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  const token = localStorage.getItem("token");

  const isLoggedIn = !!token;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setMenuOpen(false);

    window.location.href = "/login";
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="container navbar-container">

        {/* LOGO */}
        <Link
          to="/"
          className="logo"
          onClick={closeMenu}
        >
          Career<span>Compass</span>
        </Link>

        {/* NAVIGATION */}
        <nav
          className={
            menuOpen
              ? "nav-menu active"
              : "nav-menu"
          }
        >
          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" onClick={closeMenu}>
            About
          </NavLink>

          <NavLink to="/careers" onClick={closeMenu}>
            Careers
          </NavLink>

          <NavLink to="/assessment" onClick={closeMenu}>
            Assessment
          </NavLink>

          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>

          {/* DASHBOARD ONLY WHEN LOGGED IN */}
          {isLoggedIn && (
            <NavLink
              to="/dashboard"
              onClick={closeMenu}
            >
              Dashboard
            </NavLink>
          )}
          {isLoggedIn && (
  <NavLink
    to="/profile"
    onClick={closeMenu}
  >
    Profile
  </NavLink>
)}
        </nav>

        {/* RIGHT SIDE BUTTONS */}
        <div className="navbar-actions">

          {/* LOGOUT ONLY WHEN LOGGED IN */}
          {isLoggedIn && (
            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}

          {/* LOGIN ONLY WHEN LOGGED OUT */}
          {!isLoggedIn && (
            <Link
              to="/login"
              className="nav-login-btn"
              onClick={closeMenu}
            >
              Login
            </Link>
          )}

          {/* REGISTER ONLY WHEN LOGGED OUT */}
          {!isLoggedIn && (
            <Link
              to="/register"
              className="btn btn-primary"
              onClick={closeMenu}
            >
              Get Started
            </Link>
          )}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;