import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <div className="text-3xl font-black text-white tracking-wide">
          My Shop 🛍️
        </div>

        <nav className="flex gap-4">
          <Link
            to="/"
            className="px-4 py-2 rounded-xl text-white font-semibold hover:bg-white/20 transition"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="px-5 py-2 rounded-xl bg-white text-indigo-600 font-bold shadow-md hover:scale-105 transition"
          >
            Cart 🛒
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;