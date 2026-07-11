import { Link } from "react-router-dom";
import MenuSection from "../components/MenuSection";
import LocationSection from "../components/LocationSection";
import BookForm from "../components/BookForm";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">Mumbai's freshest table</div>
        <h1>Bold flavors,<br />grown-up fun.</h1>
        <p>
          Zest & Vine is where fresh, seasonal ingredients meet food that
          doesn't take itself too seriously. Come hungry, leave happy.
        </p>
        <div className="hero-actions">
          <a href="#book" className="btn btn-primary">Book a Table</a>
          <a href="#menu" className="btn btn-outline">View Menu</a>
        </div>
      </section>

      <section className="section" id="menu">
        <div className="container">
          <div className="section-header">
            <h2>Our Menu</h2>
            <p>A taste of what's cooking. Tap a category to explore.</p>
          </div>
          <MenuSection compact />
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <Link to="/menu" className="btn btn-outline">See Full Menu</Link>
          </div>
        </div>
      </section>

      <section className="section" id="location" style={{ background: "var(--bg-soft)" }}>
        <div className="container">
          <div className="section-header">
            <h2>Find Us</h2>
            <p>Come say hi, we keep a table warm.</p>
          </div>
          <LocationSection />
        </div>
      </section>

      <section className="section" id="book">
        <div className="container">
          <div className="section-header">
            <h2>Book a Table</h2>
            <p>Fill in your details and we'll confirm shortly.</p>
          </div>
          <Reveal>
            <BookForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
