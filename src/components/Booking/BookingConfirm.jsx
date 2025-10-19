import React from "react";
import { useLocation } from "react-router-dom";
import QRCode from "qrcode.react";

function BookingConfirm() {
  const { state } = useLocation();
  const { from, to, date, fare = 750 } = state || {};
  const ticketId = `TCK${Math.floor(100000 + Math.random() * 900000)}`;
  const bookingData = `Ticket No: ${ticketId}\nFrom: ${from}\nTo: ${to}\nDate: ${date}\nFare: ₹${fare}`;

  return (
    <div
      className="container mt-5 text-center"
      style={{
        background: "linear-gradient(135deg, #007bff 0%, #6610f2 100%)",
        color: "white",
        padding: "30px",
        borderRadius: "20px",
        maxWidth: "500px",
      }}
    >
      <h2 className="fw-bold mb-3">🎉 Booking Confirmed!</h2>
      <p className="fs-5">Your ticket details are below 👇</p>

      <div className="card text-dark mt-3 p-3 shadow" style={{ borderRadius: "15px" }}>
        <h5 className="fw-bold">Ticket No: {ticketId}</h5>
        <p><strong>From:</strong> {from}</p>
        <p><strong>To:</strong> {to}</p>
        <p><strong>Date:</strong> {date}</p>
        <p><strong>Fare:</strong> ₹{fare}</p>
      </div>

      <div className="mt-4">
        <QRCode value={bookingData} size={180} bgColor="#ffffff" fgColor="#000000" level="H" />
        <p className="mt-3">📱 Scan this QR to view ticket info</p>
      </div>
    </div>
  );
}

export default BookingConfirm;