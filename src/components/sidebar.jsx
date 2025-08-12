import React, {useState} from 'react';
import { Search, ChevronDown, ShoppingCart, Bell } from 'lucide-react';
import { HiCheckBadge } from "react-icons/hi2";
import { FaCrown } from "react-icons/fa";

const FilterSidebar = () => {
  const [minOrder, setMinOrder] = useState(500);

  return (
    <div className="w-64 min-h-screen bg-white p-4 border-r border-gray-200">
      <h3 className="font-semibold mb-4 flex items-center">Filter</h3>
      
      {/* Suppliers Types */}
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <h4 className="font-medium mb-3">Suppliers Types</h4>
        </div>
        <div className="space-y-2">
          <div className="flex gap-x-2 items-center">
            <input type="checkbox" name="trade" id="trade" />
            <label htmlFor='trade' className="flex gap-x-1 items-center cursor-pointer">
              <div className="relative">
                <FaCrown size={20} className='text-orange-500'/>
              </div>
              <span className="text-sm text-gray-600">Trade Assurance</span>
            </label>
          </div>
          <div className="flex gap-x-2 items-center">
            <input type="checkbox" name="suppliers" id="suppliers" />
            <label htmlFor='suppliers' className="flex gap-x-2 items-center cursor-pointer">
              <div className="relative">
              <HiCheckBadge size={22} className='text-blue-500'/>
              </div>
              <span className="text-sm text-gray-600">Verified Suppliers</span>
            </label>
          </div>
        </div>
      </div>

      {/* Product Types */}
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <h4 className="font-medium mb-3">Product Types</h4>
        </div>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <div className="relative mr-3">
              <div className="w-4 h-4 border-2 border-orange-500 rounded flex items-center justify-center bg-orange-500">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <span className="text-sm text-gray-600">Ready to Ship</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <div className="relative mr-3">
              <div className="w-4 h-4 border-2 border-orange-500 rounded flex items-center justify-center bg-orange-500">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <span className="text-sm text-gray-600">Paid Samples</span>
          </label>
        </div>
      </div>

      {/* Condition */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 flex items-center">Condition</h4>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <div className="relative mr-3">
              <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
            </div>
            <span className="text-sm text-gray-600">New Stuff</span>
          </label>
          <label className="flex items-center cursor-pointer">
            <div className="relative mr-3">
              <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
            </div>
            <span className="text-sm text-gray-600">Second hand</span>
          </label>
        </div>
      </div>

      {/* Min Order */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 flex items-center">Min Order</h4>
        <div className="relative mb-4">
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs">
            $500
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full relative">
            <div className="h-2 bg-orange-500 rounded-full" style={{ width: '49%' }}></div>
            <div 
              className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-md cursor-pointer"
              style={{ left: '49%' }}
            ></div>
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>10</span>
          <span>1000</span>
        </div>
      </div>

      {/* Price */}
      <div className="mb-6">
        <h4 className="font-medium mb-3 flex items-center">Price</h4>
        <div className="space-y-3">
          {/* Price Input Fields */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">$</span>
            </div>
            <input
              type="text"
              placeholder="100"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-medium">$</span>
            </div>
            <input
              type="text"
              placeholder="6000"
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-orange-500"
            />
          </div>
          
          {/* Price Range Options */}
          <div className="space-y-2 mt-4 -ml-1">
            <div className="text-sm text-gray-600 py-2 px-3 mr-30 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
              Under $500
            </div>
            <div className="text-sm text-gray-600 py-2 px-3 mr-25 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
              $500 - $1000
            </div>
            <div className="text-sm text-gray-600 py-2 px-3 mr-25 border border-gray-200 rounded cursor-pointer hover:bg-gray-50">
              $1000 - $1500
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default FilterSidebar