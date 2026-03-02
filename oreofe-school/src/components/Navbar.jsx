import { Link } from "react-router-dom";
import "../styles/global.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-flex">
        <h2 className="logo">Ore-ofe Oluwa Schools</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/admissions">Admissions</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="admin-btn">Admin</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
