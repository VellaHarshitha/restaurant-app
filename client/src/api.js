import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createBooking = (data) => API.post("/bookings", data);
export const getBookings = () => API.get("/bookings");
export const updateBookingStatus = (id, status) =>
  API.patch(`/bookings/${id}`, { status });
export const adminLogin = (password) =>
  API.post("/admin/login", { password });

export default API;
