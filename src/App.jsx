import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import BusList from "./components/Booking/BusList";
import Header from "./components/header/Header";
import About from "./components/about/About";
import BusSearch from "./components/Booking/BusSearch";
import SeatSelection from "./components/Booking/SeatSelection";
import BookingConfirm from "./components/Booking/BookingConfirm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/"element={<><Header /><BusSearch /></> }/>

        <Route path="/buslist" element={<BusList />} />
        <Route path="/booking/1" element={<SeatSelection />} />
      </Routes>
    </>
  );
}

export default App;
