
import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isHomePage = location.pathname === "/";

  return (
    <header
      className={`tripora-navbar ${
        isHomePage ? "tripora-navbar-home" : ""
      }`}
    >
      <NavLink to="/" className="navbar-logo">
        tripora<span>.</span>
      </NavLink>

      <nav className="navbar-links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/explore">
          Explore
        </NavLink>

        <NavLink to="/plan">
          Plan My Trip
        </NavLink>

        <NavLink to="/my-trips">
          My Travel Space
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>

        <NavLink to="/Account">
          Account
        </NavLink>
      </nav>

      <NavLink to="/plan" className="navbar-cta">
        Start Planning
      </NavLink>
    </header>
  );
}

export default Navbar;
