"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed z-50 transition-all duration-500 ${
        scroll
          ? "top-0 left-0 w-full bg-black/40 py-4"
          : "top-5 left-0 w-full bg-transparent py-0"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-10 transition-all duration-500 ${
          scroll
            ? "rounded-none bg-transparent"
            : "rounded-full bg-white/10 backdrop-blur-lg border border-white/20 py-4"
        }`}
      >
        <div className="flex items-center justify-between text-white">
          
          {/* Logo */}
          <h1 className="text-2xl font-bold">
            Foodie<span className="text-orange-400">Hub</span>
          </h1>

          {/* Menu */}
          <nav className="hidden md:flex gap-8">
            <a href="/">Home</a>
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          {/* Button */}
          <button className="bg-orange-500 px-6 py-2 rounded-full">
            Book Table
          </button>
        </div>
      </div>
    </header>
  );
}