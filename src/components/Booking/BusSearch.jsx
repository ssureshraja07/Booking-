import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';

function BusSearch() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!from || !to || !date) {
      alert('Please fill all fields!');
      return;
    }
    navigate('/buslist', { state: { from, to, date } });
  };

  const districts = [
    "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
    "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur",
    "Krishnagiri", "Madurai", "Nagapattinam", "Namakkal", "Perambalur", "Pudukkottai",
    "Ramanathapuram", "Ranipet", "Salem", "Sivagangai", "Tenkasi", "Thanjavur",
    "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur",
    "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar",
    "Mayiladuthurai", "Nilgiris"
  ];

  return (
    <div className="container mt-5 d-flex justify-content-center ">
      <div
        className="card shadow-lg p-4 text-center"
        style={{
          borderRadius: '20px',
          width: '100%',
          maxWidth: '500px',
          background: 'linear-gradient(135deg, #007bff 0%, #6610f2 100%)',
          color: 'white',
        }}
      >
        <h3 className="mb-4 fw-bold">🚌 Search Your Bus</h3>

        <div className="mb-3">
          <label className="form-label fw-semibold">From</label>
          <select
            className="form-select form-select-lg"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            <option value="">Select District</option>
            {districts.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">To</label>
          <select
            className="form-select form-select-lg"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            <option value="">Select District</option>
            {districts.map((d, i) => (
              <option key={i} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">Date</label>
          <input
            type="date"
            className="form-control form-control-lg"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button
          onClick={handleSearch}
          className="btn btn-light fw-bold px-5 py-2 shadow"
        >
          Search Bus
        </button>
      </div>
    </div>
  );
}

export default BusSearch;