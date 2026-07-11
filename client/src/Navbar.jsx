import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Zest<span>&</span>Vine
      </div>
      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/menu">Menu</NavLink></li>
        <li><NavLink to="/location">Location</NavLink></li>
        <li><NavLink to="/book" className="btn btn-primary">Book a Table</NavLink></li>
      </ul>
    </nav>
  );
}
