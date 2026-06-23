import React from 'react';
import { Plus } from 'lucide-react';

const ProductCard = ({ image, name, weight, price, badge }) => {
  // Mapping badge text to specific colors
  const badgeColors = {
    Fresh: 'bg-green-600',
    Organic: 'bg-emerald-800',
    Bestseller: 'bg-orange-500',
  };

  return (
    <div className="bg-white rounded-2xl p-3 border border-slate-100 hover:shadow-xl transition-all group cursor-pointer flex flex-col h-full">
      {/* Product Image & Badge */}
      <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4 relative">
        {badge && (
          <span className={`absolute top-2 left-2 ${badgeColors[badge] || 'bg-slate-700'} text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase z-10`}>
            {badge}
          </span>
        )}
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      
      {/* Product Details */}
      <div className="flex-1 space-y-1 pb-2">
        <h4 className="font-bold text-sm text-slate-800 leading-tight group-hover:text-[#16a34a] transition-colors line-clamp-2">
          {name}
        </h4>
        <p className="text-xs text-slate-400 font-medium">{weight}</p>
      </div>

      {/* Pricing & Add Button */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-lg font-black text-slate-900">₹{price}</span>
        <button 
          className="bg-[#16a34a] hover:bg-green-700 text-white p-2 rounded-lg transition-all shadow-md active:scale-95"
          aria-label="Add to cart"
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;