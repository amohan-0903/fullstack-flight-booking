import React, { useState } from "react";
import axios from "axios";

function BookingForm() {
  const [form, setForm] = useState({ passengerName: "", flightNumber: "", seatNumber: "" });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/bookings", form)
      .then(() => alert("Booking created!"))
      .catch(err => console.error(err));
  };
  return (
    <div className="container mt-3">
      <h2>Create Booking</h2>
      <form onSubmit={handleSubmit}>
        <input name="passengerName" placeholder="Passenger Name" onChange={handleChange} className="form-control mb-2"/>
        <input name="flightNumber" placeholder="Flight Number" onChange={handleChange} className="form-control mb-2"/>
        <input name="seatNumber" placeholder="Seat Number" onChange={handleChange} className="form-control mb-2"/>
        <button className="btn btn-primary" type="submit">Book</button>
      </form>
    </div>
  );
}
export default BookingForm;
