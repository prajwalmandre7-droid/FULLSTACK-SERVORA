// function Navbar() {
//   return (
//     <nav>
//       <h2>CampusConnect</h2>

//       <div>
//         <a href="/">Home</a>
//         <a href="/students">Students</a>
//         <a href="/placements">Placements</a>
//         <a href="/login">Login</a>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Wrench, ArrowRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  // Controls whether the mobile navigation menu is open.
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after the user selects a link.
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container">
        {/* Brand logo */}
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Wrench size={23} />
          </span>
          <span>SERVORA<span className="brand-dot">.</span></span>
        </a>

        {/* Desktop navigation links */}
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#workers" onClick={closeMenu}>Find workers</a>

          <Link to="/login" className="nav-cta">
            Login
          </Link>

          <Link to="/register" className="nav-cta">
            Register
          </Link>

          <div className="mobile-nav-actions">
            <Link to="/login" className="nav-login" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/register" className="nav-login" onClick={closeMenu}>
              Register
            </Link>
          </div>
        </div>

        {/* Desktop call-to-action */}
        <a href="#join" className="nav-cta">
          Join Servora <ArrowRight size={16} />
        </a>

        <ThemeToggle />

        {/* Mobile menu button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
