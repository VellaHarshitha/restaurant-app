import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Zest<span>&</span>Vine
      </Link>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><a href="/#menu">Menu</a></li>
        <li><a href="/#location">Location</a></li>
        <li><a href="/#book" className="btn btn-primary">Book a Table</a></li>
        <li><NavLink to="/admin" style={{ fontSize: "0.85rem", opacity: 0.6 }}>Admin</NavLink></li>
      </ul>
    </nav>
  );
}
