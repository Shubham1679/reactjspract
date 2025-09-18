// HeaderSearch.jsx
import React from "react";
import { Search, ShoppingCart, User } from "lucide-react";

const HeaderSearch = () => {
  return (
    <header className="bg-amber-400 shadow-md  top-0 left-0 w-full z-50 mb-12" >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-xl font-bold text-stone-600">ShopLogo</div>

        {/* Search Bar */}
        <div className="flex-1 mx-6">
          <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
            <Search className="text-gray-400 w-4 h-4 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent text-sm w-full focus:outline-none"
            />
          </div>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <ShoppingCart className="w-5 h-5 text-gray-700 cursor-pointer" />
          <User className="w-5 h-5 text-gray-700 cursor-pointer" />
        </div>
      </div>
    </header>
  );
};

export default HeaderSearch;
