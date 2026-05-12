"use client";

import { useEffect, useState } from "react";

export default function Header() {

  // =========================
  // STATES
  // =========================

  const [scroll, setScroll] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  // =========================
  // SCROLL EFFECT
  // =========================

  useEffect(() => {

    const handleScroll = () => {
      setScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);

  }, []);

  return (

    <header className="fixed top-0 left-0 w-full z-50 py-4 transition-all duration-500">

      {/* =========================
          MAIN HEADER
      ========================= */}

      <div
        className={`max-w-7xl mx-auto px-6 md:px-10 transition-all duration-500 ${
          scroll

            // Scroll Style
            ? "rounded-none bg-white/10 backdrop-blur-lg border border-white/20 py-4"

            // Default Style
            : "rounded-full bg-white/10 backdrop-blur-lg border border-white/20 py-4 mt-2"
        }`}
      >

        <div className="flex items-center justify-between text-white">

          {/* =========================
              LOGO
          ========================= */}

          <h1 className="text-2xl font-bold">

            Foodie
            <span className="text-orange-400">
              Hub
            </span>

          </h1>

          {/* =========================
              DESKTOP MENU
          ========================= */}

          <nav className="hidden md:flex items-center gap-8">

            <a
              href="/"
              className="hover:text-orange-400 transition"
            >
              Home
            </a>

            <a
              href="#menu"
              className="hover:text-orange-400 transition"
            >
              Menu
            </a>

            <a
              href="#about"
              className="hover:text-orange-400 transition"
            >
              About
            </a>

            <a
              href="#contact"
              className="hover:text-orange-400 transition"
            >
              Contact
            </a>

          </nav>

          {/* =========================
              DESKTOP BUTTON
          ========================= */}

          <button className="hidden md:block bg-orange-500 hover:bg-orange-600 transition px-6 py-2 rounded-full">

            Book Table

          </button>

          {/* =========================
              MOBILE MENU BUTTON
          ========================= */}

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden flex flex-col gap-1"
          >

            <span className="w-7 h-[3px] bg-white rounded-full"></span>

            <span className="w-7 h-[3px] bg-white rounded-full"></span>

            <span className="w-7 h-[3px] bg-white rounded-full"></span>

          </button>

        </div>
      </div>

      {/* =========================
          MOBILE SIDEBAR
      ========================= */}

      <div
        className={`fixed top-0 left-0 h-screen w-[280px] bg-white/10 backdrop-blur-xl border-r border-white/20 z-50 transition-all duration-500 ${
          menuOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        {/* Sidebar Content */}
        <div className="p-6 text-white h-full flex flex-col">

          {/* Top */}
          <div className="flex items-center justify-between mb-10">

            {/* Logo */}
            <h2 className="text-2xl font-bold">

              Foodie
              <span className="text-orange-400">
                Hub
              </span>

            </h2>

            {/* Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="text-3xl"
            >
              ×
            </button>

          </div>

          {/* =========================
              MOBILE MENU
          ========================= */}

          <nav className="flex flex-col gap-6 text-lg">

            <a
              href="/"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange-400 transition"
            >
              Home
            </a>

            <a
              href="#menu"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange-400 transition"
            >
              Menu
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange-400 transition"
            >
              About
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hover:text-orange-400 transition"
            >
              Contact
            </a>

          </nav>

          {/* =========================
              BUTTON
          ========================= */}

          <button className="mt-auto bg-orange-500 hover:bg-orange-600 transition py-3 rounded-full font-semibold">

            Book Table

          </button>

        </div>
      </div>

      {/* =========================
          OVERLAY
      ========================= */}

      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-all duration-500 ${
          menuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      ></div>

    </header>
  );
}