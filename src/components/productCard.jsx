import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

const ProductCard = ({ 
  image, 
  price, 
  originalPrice, 
  title, 
  rating, 
  soldCount 
}) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
    <div className="bg-gray-100 p-4 h-48 flex items-center justify-center">
      <img src={image} alt={title} className="max-w-full max-h-full object-contain" />
    </div>
    
    <div className="p-4">
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-xl font-bold text-gray-900">${price}</span>
        {originalPrice && (
          <span className="text-sm text-gray-500 line-through">${originalPrice}</span>
        )}
      </div>
      
      <h3 className="text-sm font-medium text-gray-900 mb-3 line-clamp-2 leading-snug">
        {title}
      </h3>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-10">
          <div className="flex items-center gap-1 bg-orange-400 text-white px-2 py-1 rounded-2xl text-xs font-medium">
            <Star className="w-3 h-3 fill-current" />
            <span>{rating}</span>
          </div>
          <span className="text-xs text-gray-500"> Sold {soldCount}</span>
        </div>
        
        <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full transition-colors">
          <ShoppingCart className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

// Main Content Area
const ProductGrid = () => {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=150&fit=crop",
      price: "1,854",
      originalPrice: "1,877",
      title: "Zenbook Pro 14 Duo OLED (UX8402, 11th Gen Intel)",
      rating: "5.0",
      soldCount: "120"
    },
    {
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=200&h=150&fit=crop",
      price: "1,439",
      originalPrice: "1,670",
      title: "Vivobook S 16X OLED (M5602, AMD Ryzen 5000)",
      rating: "4.8",
      soldCount: "50"
    },
    {
      image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=200&h=150&fit=crop",
      price: "575",
      originalPrice: "650",
      title: "Vivobook 13 Slate OLED (T3300, 11th Gen Intel)",
      rating: "4.8",
      soldCount: "24"
    },
    {
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=200&h=150&fit=crop",
      price: "2,237",
      originalPrice: "2,340",
      title: "Zenbook Pro 16X OLED (UX7602, 11th Gen Intel)",
      rating: "4.7",
      soldCount: "80"
    },
    {
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=150&fit=crop",
      price: "5,881",
      originalPrice: "5,990",
      title: "ProArt Studiobook Pro 16 OLED (W7600,11th Gen Intel)",
      rating: "4.9",
      soldCount: "68"
    },
    {
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=200&h=150&fit=crop",
      price: "400",
      originalPrice: "450",
      title: "Vivobook Go 14 Flip (TP1400, 11th Gen Intel)",
      rating: "4.5",
      soldCount: "32"
    },
    {
      image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200&h=150&fit=crop",
      price: "450",
      originalPrice: "500",
      title: "Zenbook 14 Flip OLED (UP5401, 11th Gen Intel)",
      rating: "4.8",
      soldCount: "100"
    },
    {
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=150&fit=crop",
      price: "2,890",
      originalPrice: "2,990",
      title: "ProArt Studiobook 16 OLED (H7600, 12th Gen Intel)",
      rating: "4.9",
      soldCount: "140"
    }
  ];

  return (
    <div className="flex-1 p-6 bg-gray-50">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm text-gray-600">
          1 - 16 over 7,000 result for <span className="text-orange-500 font-medium">"Asus"</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">Sort by :</span>
          <select className="text-sm border border-gray-300 rounded px-3 py-1 bg-white">
            <option>Best Match</option>
          </select>
          <div className="grid grid-cols-2 gap-1">
            <div className="w-2 h-2 bg-gray-400 rounded-sm"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-sm"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-sm"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-sm"></div>
          </div>
        </div>
      </div>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-3 mb-6">
        {[
          'Ready to ship',
          'Paid Samples', 
          'Price Minimum',
          'Price Maximum',
          'Minimal Order'
        ].map((filter, index) => (
          <div key={index} className="flex items-center gap-2 bg-white border border-gray-300 rounded-full px-3 py-1 text-sm text-gray-600">
            <span>{filter}</span>
            <button className="text-gray-400 hover:text-gray-600">×</button>
          </div>
        ))}
        <button className="text-orange-500 text-sm font-medium hover:underline">
          Clear All Filters
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>

      {/* dots */}
      <div className="flex justify-center mt-8 gap-2">
        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
        <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
      </div>
    </div>
  );
};

export default ProductGrid;