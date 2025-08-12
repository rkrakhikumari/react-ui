import React from 'react';
import { Search, ChevronDown, ShoppingCart, Bell } from 'lucide-react';
import usFlag from "../assets/usa.png";
import manImage from "../assets/man.png"

const OdaplaceHeader = () => {
  return (
    <div className="w-full h-full">
      {/* Top Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-6">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">O</span>
            </div>
            <span className="font-bold text-lg text-gray-900">Odaplace</span>
          </div>
          
        </div>
        
          {/* Search Bar */}
          <div className="flex-1 mx-15 flex justify-center w-full">
            <div className="relative flex items-center w-full">
              {/* Input */}
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-35 pr-28 py-2.5 border border-slate-300 text-black placeholder-gray-400 rounded-full text-sm outline-none"
              />

              {/* Location inside input */}
              <div className="absolute left-4 flex items-center space-x-2 text-gray-500 border-r pr-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm">New York</span>
              </div>

              {/* Search button inside input */}
              <button className="absolute right-1 top-1/2 transform -translate-y-1/2 text-white bg-orange-500 flex gap-x-2 items-center px-5 py-1.5 rounded-full text-sm">
                <Search size={18} />
                Search
              </button>
            </div>
          </div>


        
        {/* Right Side Icons */}
        <div className="flex items-center space-x-4 mr-6">
          {/* Language/Country */}
          <div className="flex items-center space-x-1 text-gray-600">
            <div className="flex items-center space-x-1 text-gray-600">
              <div className="w-7 h-7 rounded-full overflow-hidden">
                <img
                  src={usFlag}
                  alt="US Flag"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <span className="text-sm">EN</span>
              <ChevronDown size={14} />
            </div>
            
          </div>
          
          {/* Cart Icon */}
          <div className="relative">
            <ShoppingCart size={20} className="text-gray-600" />
          </div>
          
          {/* Notification Bell */}
          <div className="relative">
            <Bell size={20} className="text-gray-600" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
              1
            </span>
          </div>
          
          {/* Message/Email Icon */}
          <div className="relative">
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 3.26a2 2 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          
          {/* Profile Avatar */}
          <div className="w-8 h-8 bg-gray-300 rounded-full overflow-hidden">
            <img 
              src={manImage} 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      
      {/* Navigation Menu */}
      <div className="px-4 py-3 bg-white border-b border-gray-200">
        <div className="flex items-center space-x-8 text-sm">
          {/* Categories with icon */}
          <div className="flex items-center space-x-1 text-gray-600">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span>Categories</span>
            <ChevronDown size={14} />
          </div>
          
          {/* Menu Items */}
          <span className="text-gray-600 hover:text-orange-500 cursor-pointer">Ready to ship</span>
          <span className="text-gray-600 hover:text-orange-500 cursor-pointer">Personal Protective</span>
          
          <div className="flex items-center space-x-1 text-gray-600 hover:text-orange-500 cursor-pointer">
            <span>Buyer Central</span>
            <ChevronDown size={14} />
          </div>
          
          <div className="flex items-center space-x-1 text-gray-600 hover:text-orange-500 cursor-pointer">
            <span>Sell on Odaplace.com</span>
            <ChevronDown size={14} />
          </div>
          
          <div className="flex items-center space-x-1 text-gray-600 hover:text-orange-500 cursor-pointer">
            <span>Help</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OdaplaceHeader;