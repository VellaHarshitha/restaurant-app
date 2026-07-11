import MenuSection from "../components/MenuSection";

export default function Menu() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Our Menu</h2>
          <p>Fresh ingredients, bold combinations, made daily.</p>
        </div>
        <MenuSection />
      </div>
    </section>
  );
}
