// src/components/Navbar.jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import GlobalContext from "../state/globalContext";
import "./Navbar.css";

function Navbar() {
  const { user } = useContext(GlobalContext); // pull user from context

  return (
    <nav className="navbar navbar-expand-lg bg-dark bg-gradient" data-bs-theme="dark">
      <div className="container-fluid">

        {/* Brand */}
        <div className="navbar-brand">
          My Online Store
        </div>

        {/* Greeting (dynamic) */}
        <div className="navbar-user ms-auto me-4">
          <span className="text-light">
            {user?.name ? `Welcome, ${user.name}!` : "Welcome!"}
          </span>
        </div>

        {/* Navigation Menu */}
        <div className="navbar-menu">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item">
              <Link to="/catalog" className="nav-link">Catalog</Link>
            </li>

            <li className="nav-item">
              <Link to="/about" className="nav-link">About</Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link">Contact</Link>
            </li>

            <li className="nav-item">
              <Link to="/admin" className="nav-link">Admin</Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
