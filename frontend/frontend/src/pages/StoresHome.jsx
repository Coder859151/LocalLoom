import { useNavigate } from 'react-router-dom';
import React from 'react';
import Navbar from '../components/Navbar';
import { 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  Clock, 
  Truck, 
  ShoppingBag,
  ShoppingCart
} from 'lucide-react';

const StoreFront = () => {
  const navigate = useNavigate();
  const categories = [
    { name: 'Groceries', icon: '🥦' },
    { name: 'Dairy', icon: '🥛' },
    { name: 'Snacks', icon: '🥨' },
    { name: 'Bakery', icon: '🍞' },
    { name: 'Pharma', icon: '💊' },
    { name: 'Home Care', icon: '🧴' },
    { name: 'Personal Care', icon: '🧼' },
    { name: 'Pet Care', icon: '🐾' },
  ];

  const stores = [
    {
      id: 1,
      name: 'Patil General Store',
      rating: '4.8',
      tag: 'Neighborhood Favorite',
      deliveryTime: '20 mins',
      categories: 'Groceries, Daily Needs, Fruits & Vegetables',
      offer: 'Free Delivery over ₹199',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 2,
      name: 'Ambarnath Dairy',
      rating: '4.5',
      tag: 'Local Pick',
      deliveryTime: '15 mins',
      categories: 'Fresh Milk, Paneer, Curd & Sweets',
      offer: 'Open until 10:00 PM',
      image: 'https://images.unsplash.com/photo-1550583760-d8cc62243291?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 3,
      name: 'Sunrise Bakery',
      rating: '4.9',
      tag: 'Top Rated',
      deliveryTime: '25 mins',
      categories: 'Cakes, Cookies, Fresh Bread & Snacks',
      offer: 'Freshly baked daily',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
    },
    {
  id: 4,
  name: 'Jadhav kirana Store',
  rating: '4.7',
  tag: 'Trusted Local',
  deliveryTime: '15 mins',
  categories: 'Groceries, Daily Essentials, Spices',
  offer: 'Flat 10% off on first order',
  image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=600',
},
{
  id: 5,
  name: 'Patel Fresh Mart',
  rating: '4.6',
  tag: 'Farm Fresh',
  deliveryTime: '30 mins',
  categories: 'Fruits, Vegetables, Organic Produce',
  offer: 'Free delivery above ₹299',
  image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600',
},
  ];

  return (
   
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      <Navbar />
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="relative rounded-3xl overflow-hidden h-[400px]">
          <img 
            src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&q=80&w=1200" 
            alt="Fresh Vegetables" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 flex flex-col justify-center px-12 text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
              Fresh harvest from local farms delivered today.
            </h1>
            <p className="text-lg opacity-90 mb-8">
              Support your neighborhood farmers and get the freshest produce at your doorstep within 30 minutes.
            </p>
            <button className="bg-[#16a34a] hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 w-fit transition-all">
              Shop Now <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Browse by Category</h2>
            <p className="text-gray-500">Everything you need from your local neighborhood.</p>
          </div>
          <button className="text-[#16a34a] font-semibold flex items-center gap-1 hover:underline text-sm">
            View All Categories <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
          {categories.map((cat) => (
            <div key={cat.name} className="flex flex-col items-center min-w-[100px] group cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center text-3xl mb-2 group-hover:scale-110 transition-transform shadow-sm">
                {cat.icon}
              </div>
              <span className="text-sm font-medium text-gray-700">{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Stores */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Popular Stores in Ambarnath</h2>
            <p className="text-gray-500">Highly rated local stores with lightning fast delivery.</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full border border-gray-200 hover:bg-white hover:shadow-md transition-all">
              <ChevronLeft size={20} className="text-gray-600" />
            </button>
            <button className="p-2 rounded-full border border-gray-200 hover:bg-white hover:shadow-md transition-all">
              <ChevronRight size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <div key={store.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
              <div className="relative h-48">
                <img src={store.image} alt={store.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold shadow-sm">
                  <Star size={14} className="text-orange-500 fill-orange-500" />
                  <span>{store.rating}</span>
                  <span className="text-gray-400 font-medium">|</span>
                  <span className="text-gray-600">{store.tag}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{store.name}</h3>
                  <span className="bg-green-50 text-[#16a34a] text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                    {store.deliveryTime}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-4 line-clamp-1">{store.categories}</p>
                
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-400">
                    {store.id === 2 ? <Clock size={14} /> : <Truck size={14} />}
                    {store.offer}
                  </div>
                  <button 
                  onClick={() => navigate('/store/1')}
                 className="bg-[#14532d] hover:bg-green-900 text-white font-bold py-4 px-6 rounded-full shadow-2xl flex items-center gap-3 transition-transform hover:scale-105">
                   View Store →
                 </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8">
        <button className="bg-[#14532d] hover:bg-green-900 text-white font-bold py-4 px-6 rounded-full shadow-2xl flex items-center gap-3 transition-transform hover:scale-105">
          <ShoppingCart size={20} />
          View Cart (2)
        </button>
      </div>
    </div>
  );
};

export default StoreFront;