import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import BookingList from "./components/BookingList";
import BookingForm from "./components/BookingForm";

function App() {
  return (
    <Router>
      <div className="container mt-3">
        <h1>Flight Booking Demo</h1>
        <nav>
          <Link to="/" className="btn btn-link">Bookings</Link>
          <Link to="/new" className="btn btn-link">New Booking</Link>
        </nav>
        <Routes>
          <Route path="/" element={<BookingList />} />
          <Route path="/new" element={<BookingForm />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;
