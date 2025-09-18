// Header2.jsx
import React, { useState } from "react";
import { Menu, X, Search, User } from "lucide-react";

const Header2 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Fixed Black Header */}
      <header className="bg-black shadow-md  top-0 left-0 w-full z-50 mb-8">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center h-16">
            {/* Left Navigation */}
            <nav className="hidden md:flex space-x-6 text-white text-sm font-medium">
              <a href="#home" className="hover:text-gray-400">
                Home
              </a>
              <a href="#about" className="hover:text-gray-400">
                About
              </a>
              <a href="#services" className="hover:text-gray-400">
                Services
              </a>
              <a href="#contact" className="hover:text-gray-400">
                Contact
              </a>
            </nav>

            {/* Center Logo */}
            <div className="text-xl font-bold text-white">MyLogo</div>

            {/* Right Side */}
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="hidden sm:flex items-center bg-gray-800 rounded-md px-2 py-1">
                <Search className="text-gray-400 w-4 h-4 mr-2" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-white text-sm focus:outline-none"
                />
              </div>

              {/* Profile Icon */}
              <button className="text-white hover:text-gray-400">
                <User className="w-5 h-5" />
              </button>

              {/* Mobile Menu Button */}
              <button
                className="text-white md:hidden"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-black text-white px-6 pb-4 space-y-2">
            <a href="#home" className="block hover:text-gray-400">
              Home
            </a>
            <a href="#about" className="block hover:text-gray-400">
              About
            </a>
            <a href="#services" className="block hover:text-gray-400">
              Services
            </a>
            <a href="#contact" className="block hover:text-gray-400">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* Add margin so content is not hidden behind header */}
      <div className="mt-20"></div>
    </>
  );
};

export default Header2;
