import React, { useEffect, useState } from "react";
import axios from "axios";

function BookingList() {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:8080/api/bookings")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div className="container mt-3">
      <h2>All Bookings</h2>
      <ul className="list-group">
        {bookings.map(b => (
          <li key={b.id} className="list-group-item">
            {b.passengerName} – {b.flightNumber} ({b.status})
          </li>
        ))}
      </ul>
    </div>
  );
}
export default BookingList;
