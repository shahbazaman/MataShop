import React, { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

const navLinks = ["Home", "Shop", "Collections", "Deals", "About"];

export default function Navbar() {
  const [cartCount] = useState(3);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,10,0.92)] backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="font-playfair text-2xl text-[#e8c97a] tracking-tight">MataShop</span>
          <span className="text-[9px] bg-[#e8c97a] text-[#0a0a0a] px-1.5 py-0.5 rounded font-bold tracking-widest mt-1">STORE </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link} href="#" className="relative text-[#c0bfb8] text-sm font-medium hover:text-[#e8c97a] transition-colors duration-200 after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#e8c97a] after:transition-all after:duration-300 hover:after:w-full">{link}</a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#c0bfb8] hover:text-white transition-colors text-xl"><CiSearch /></button>
          <button className="text-[#c0bfb8] hover:text-white transition-colors text-xl"><FaHeart /></button>
          <button className="relative">
            <span className="text-[22px]"><FaShoppingCart /></span>
            <span className="absolute -top-1 -right-1 bg-[#e8c97a] text-[#0a0a0a] text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              {cartCount}
            </span>
          </button>
          <button className="md:hidden text-[#c0bfb8] text-xl" onClick={() => setMenuOpen(!menuOpen)}><GiHamburgerMenu /></button>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#111] border-t border-white/[0.08] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a key={link} href="#" className="text-[#c0bfb8] text-sm font-medium hover:text-[#e8c97a]"> {link} </a>
          ))}
        </div>
      )}
    </nav>
  );
}
