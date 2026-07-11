import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", padding: "120px 24px" }}>
      <h2 style={{ fontSize: "3rem", marginBottom: "12px" }}>🍋 404</h2>
      <p style={{ color: "var(--text-soft)", marginBottom: "24px" }}>
        This table doesn't exist. Let's get you back.
      </p>
      <Link to="/" className="btn btn-primary">Back to Home</Link>
    </section>
  );
}
