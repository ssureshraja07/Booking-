import React, { useState } from "react";
import "./SeatSelection.css";
import { Navigate } from "react-router-dom";

const SeatSelection = () => {
  const rows = 8;
  const seatPrice = 750;

  const bookedSeats = ["1A", "3B", "5C", "7D"];
  const [selectedSeats, setSelectedSeats] = useState([]);
  //navigate("/confirm-booking", {state:{from,to,date,fare: totalAmount}})

  const toggleSeat = (seatId) => {
    if (bookedSeats.includes(seatId)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const totalAmount = selectedSeats.length * seatPrice;

  return (
    <div className="seat-container">
      <h3 className="title">🚌 Select Your Seats</h3>
      <div className="bus-layout">
        {[...Array(rows)].map((_, rowIndex) => {
          const rowLabel = rowIndex + 1;
          return (
            <div key={rowLabel} className="seat-row">
              <div className="seat-group">
                {["A", "B"].map((col) => {
                  const seatId = `${rowLabel}${col}`;
                  return (
                    <div
                      key={seatId}
                      className={`seat ${
                        bookedSeats.includes(seatId)
                          ? "booked"
                          : selectedSeats.includes(seatId)
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
              <div className="aisle"></div>
              <div className="seat-group">
                {["C", "D"].map((col) => {
                  const seatId = `${rowLabel}${col}`;
                  return (
                    <div
                      key={seatId}
                      className={`seat ${
                        bookedSeats.includes(seatId)
                          ? "booked"
                          : selectedSeats.includes(seatId)
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => toggleSeat(seatId)}
                    >
                      {seatId}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="summary">
        <p>Selected Seats: {selectedSeats.join(", ") || "None"}</p>
        <p>Total Amount: ₹{totalAmount}</p>
        <button
          className="confirm-btn"
          disabled={selectedSeats.length === 0}
        >
          Confirm Seat
        </button>
      </div>
    </div>
  );
};

export default SeatSelection;