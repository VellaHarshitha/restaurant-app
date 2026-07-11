import BookForm from "../components/BookForm";

export default function Book() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Book a Table</h2>
          <p>Fill in your details and we'll confirm shortly.</p>
        </div>
        <BookForm />
      </div>
    </section>
  );
}
