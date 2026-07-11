import LocationSection from "../components/LocationSection";

export default function Location() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Find Us</h2>
          <p>Come say hi, we keep a table warm.</p>
        </div>
        <LocationSection />
      </div>
    </section>
  );
}
