import React from 'react';
import { Star, Clock, ArrowRight } from 'lucide-react';

const StoreCard = ({ name, image, rating, deliveryTime, category, deliveryOffer }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group cursor-pointer">
      {/* Store Header Image */}
      <div className="relative h-44 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        {/* Rating Badge Overlay */}
        <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold shadow-md">
          <Star size={14} className="text-orange-500 fill-orange-500" />
          <span>{rating}</span>
        </div>
      </div>

      {/* Store Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{name}</h3>
          <span className="bg-green-50 text-[#16a34a] text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider whitespace-nowrap">
            {deliveryTime}
          </span>
        </div>
        
        <p className="text-xs text-gray-400 font-medium mb-4 line-clamp-1">
          {category}
        </p>
        
        {/* Footer info & View Button */}
        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
            <Clock size={14} className="text-gray-400" />
            {deliveryOffer}
          </div>
          <button className="text-[#16a34a] font-bold text-xs flex items-center gap-1 hover:gap-2 transition-all">
            View Store <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreCard;