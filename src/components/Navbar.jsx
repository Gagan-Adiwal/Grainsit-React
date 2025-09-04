import React, { useState } from "react";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ cart }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img
            src="icons/grainsit.png"
            alt="Grainsit Logo"
            className="h-8 w-8 object-contain"
          />
          <span className="text-2xl font-bold text-orange-600">Grainsit</span>
        </Link>

        {/* Search bar (hidden on mobile) */}
        <div className="hidden md:flex items-center bg-gray-100 px-3 py-1 rounded-lg w-1/2">
          <Search className="h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search for groceries..."
            className="bg-transparent w-full px-2 py-1 outline-none text-black"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/" className="text-black font-medium hover:text-orange-600">
            Home
          </Link>
          <Link
            to="/login"
            className="text-black font-medium hover:text-orange-600"
          >
            Login
          </Link>

          <Link
            to="/cart-page"
            className="flex items-center bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
          >
            <ShoppingCart className="mr-2 h-5 w-5" />
            Cart ({cart.length})
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <div className="flex flex-col px-4 py-3 space-y-3">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="text-black font-medium hover:text-orange-600"
            >
              Home
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="text-black font-medium hover:text-orange-600"
            >
              Login
            </Link>
            <Link
              to="/cart-page"
              onClick={() => setMenuOpen(false)}
              className="flex items-center bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Cart ({cart.length})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
