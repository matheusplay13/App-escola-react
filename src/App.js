import React from "react";
import Navbar from "./components/NavBar";
import Home from "./components/Home";
import Escola from "./components/Escola";
import SobreMim from "./components/SobreMim";
import "./index.css";
import Footer from "./components/Footer"
export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Home />
      <Escola />
      <SobreMim />
      <Footer />
    </div>
  );
}