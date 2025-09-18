// HeaderSimple.jsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const HeaderSimple = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md static top-0 left-0 w-full z-50 mb-10">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-xl font-bold text-blue-600">MyLogo</div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <a href="#home" className="hover:text-blue-600">
            Home
          </a>
          <a href="#about" className="hover:text-blue-600">
            About
          </a>
          <a href="#services" className="hover:text-blue-600">
            Services
          </a>
          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </nav>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-2 shadow-md">
          <a href="#home" className="block">
            Home
          </a>
          <a href="#about" className="block">
            About
          </a>
          <a href="#services" className="block">
            Services
          </a>
          <a href="#contact" className="block">
            Contact
          </a>
        </div>
      )}
    </header>
  );
};

export default HeaderSimple;
