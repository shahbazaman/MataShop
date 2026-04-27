import React from "react";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import PromoBanner from "./components/PromoBanner";
import "./index.css";

export default function App() {
  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f0] min-h-screen">
      <Navbar />
      <Carousel />
      <PromoBanner />
    </div>
  );
}
