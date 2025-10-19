import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function BusList() {
  const { state } = useLocation()
  const navigate = useNavigate()

  const buses = [
    { id: 1, name: 'TN Express', departure: '06:00 AM', arrival: '01:30 PM', fare: 750 },
    { id: 2, name: 'Madurai Deluxe', departure: '09:00 AM', arrival: '04:00 PM', fare: 550 }
  ]

  return (
    <div className="container mt-5">
      <h3 className="text-center fw-bold mb-4">
        🚌 Available Buses from {state?.from} to {state?.to}
      </h3>
      <div className="row">
        {buses.map(bus => (
          <div key={bus.id} className="col-md-6 mb-3">
            <div className="card shadow-sm p-3">
              <h5>{bus.name}</h5>
              <p>Departure: {bus.departure}</p>
              <p>Arrival: {bus.arrival}</p>
              <p>Fare: ₹{bus.fare}</p>
              <button
                className="btn btn-success w-100"
                onClick={() => navigate(`/booking/${bus.id}`, { state: { bus } })}
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BusList