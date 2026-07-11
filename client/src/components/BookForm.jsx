import { useState } from "react";
import { createBooking } from "../api";
import { useToast } from "../context/ToastContext";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  partySize: 2,
  occasion: "None",
  notes: "",
};

export default function BookForm() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createBooking({ ...form, partySize: Number(form.partySize) });
      showToast("Table booked! Check your email for confirmation.", "success");
      setForm(initialForm);
    } catch (err) {
      showToast(err.response?.data?.message || "Something went wrong. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="field">
            <label>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label>Phone</label>
            <input type="tel" name="phone" pattern="[0-9]{10,15}" title="Enter a valid phone number (10-15 digits)" value={form.phone} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Party Size</label>
            <input type="number" name="partySize" min="1" max="20" value={form.partySize} onChange={handleChange} required />
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label>Date</label>
            <input type="date" name="date" min={new Date().toISOString().split("T")[0]} value={form.date} onChange={handleChange} required />
          </div>
          <div className="field">
            <label>Time</label>
            <input type="time" name="time" value={form.time} onChange={handleChange} required />
          </div>
        </div>

        <div className="field">
          <label>Occasion</label>
          <select name="occasion" value={form.occasion} onChange={handleChange}>
            <option>None</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Date Night</option>
            <option>Business</option>
            <option>Other</option>
          </select>
        </div>

        <div className="field">
          <label>Special Requests (optional)</label>
          <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={loading}>
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </form>
    </div>
  );
}
