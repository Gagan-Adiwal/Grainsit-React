import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-12 py-6">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        {/* Copyright */}
        <p className="text-gray-700">
          © {new Date().getFullYear()}{" "}
          <span className="text-orange-600 font-semibold">Grainsit</span>. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex space-x-4 mt-3 md:mt-0">
          <Link
            to="/about"
            className="text-gray-700 hover:text-orange-600 font-medium"
          >
            About
          </Link>
          <Link
            to="/contact"
            className="text-gray-700 hover:text-orange-600 font-medium"
          >
            Contact
          </Link>
          <Link
            to="/privacy-policy"
            className="text-gray-700 hover:text-orange-600 font-medium"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
