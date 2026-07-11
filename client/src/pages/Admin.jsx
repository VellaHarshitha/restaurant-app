import { useState, useEffect } from "react";
import { adminLogin, getBookings, updateBookingStatus } from "../api";
import { TableSkeleton } from "../components/Skeleton";
import { useToast } from "../context/ToastContext";

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [actioningId, setActioningId] = useState(null);
  const { showToast } = useToast();

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await getBookings();
      setBookings(res.data);
    } catch (err) {
      showToast("Failed to load bookings", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authed) fetchBookings();
  }, [authed]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await adminLogin(password);
      if (res.data.success) setAuthed(true);
    } catch (err) {
      setLoginError(err.response?.data?.message || "Login failed");
    }
  };

  const handleStatusChange = async (id, status) => {
    setActioningId(id);
    try {
      const res = await updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b._id === id ? res.data : b)));
      showToast(`Booking ${status}`, status === "confirmed" ? "success" : "error");
    } catch (err) {
      showToast("Action failed, try again", "error");
    } finally {
      setActioningId(null);
    }
  };

  if (!authed) {
    return (
      <div className="admin-login">
        <h2 style={{ marginBottom: "8px" }}>Admin Login</h2>
        <p style={{ color: "var(--text-soft)", marginBottom: "24px" }}>Enter the admin password to view bookings.</p>
        <form onSubmit={handleLogin}>
          <div className="field">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {loginError && <div className="form-msg error">{loginError}</div>}
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Log In</button>
        </form>
      </div>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-header" style={{ textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h2>Bookings</h2>
            <p>{bookings.length} total bookings</p>
          </div>
          <button className="btn btn-outline" onClick={fetchBookings}>Refresh</button>
        </div>

        {loading ? (
          <TableSkeleton />
        ) : bookings.length === 0 ? (
          <p style={{ color: "var(--text-soft)" }}>No bookings yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Date & Time</th>
                  <th>Party</th>
                  <th>Occasion</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id}>
                    <td>{b.name}</td>
                    <td>{b.email}<br /><span style={{ color: "var(--text-soft)" }}>{b.phone}</span></td>
                    <td>{b.date} at {b.time}</td>
                    <td>{b.partySize}</td>
                    <td>{b.occasion}</td>
                    <td><span className={`status-pill ${b.status}`}>{b.status}</span></td>
                    <td>
                      <button
                        className="action-btn confirm"
                        disabled={b.status === "confirmed" || actioningId === b._id}
                        onClick={() => handleStatusChange(b._id, "confirmed")}
                      >
                        Confirm
                      </button>
                      <button
                        className="action-btn cancel"
                        disabled={b.status === "cancelled" || actioningId === b._id}
                        onClick={() => handleStatusChange(b._id, "cancelled")}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
