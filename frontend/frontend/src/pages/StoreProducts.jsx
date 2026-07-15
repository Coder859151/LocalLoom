import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CartButton from '../components/CartButton';
import { 
  Search, 
  MapPin, 
  Bell, 
  ShoppingBasket, 
  ChevronRight, 
  Star, 
  Clock, 
  Heart, 
  ListFilter, 
  ArrowUpDown, 
  Plus,
  Truck
} from 'lucide-react';

const StoreProducts = () => {
  const [activeCategory, setActiveCategory] = useState('Fresh Vegetables');

  const categories = [
    'Fresh Vegetables',
    'Fruits',
    'Dairy & Bread',
    'Snacks',
    'Beverages',
    'Household'
  ];
const [products, setProducts] = useState([]);

useEffect(() => {
  axios.get(`${process.env.REACT_APP_API_URL}/products`)
    .then(res => {
      console.log('Products received:', res.data);
      setProducts(res.data);
    })
    .catch(err => console.log('Error:', err));
}, []);
          
      const { cart, addToCart } = useCart();
        
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
     <Navbar cartCount={cart.length} />
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-8 shrink-0">
            <div className="flex items-center gap-1">
              <div className="bg-green-600 p-1 rounded text-white font-bold text-xl">LL</div>
              <span className="text-xl font-bold tracking-tight">LocalLoom</span>
            </div>
            <div className="hidden lg:flex items-center gap-1 text-sm text-slate-500 bg-slate-50 px-3 py-2 rounded-full border border-slate-100">
              <MapPin size={16} className="text-green-600" />
              <span className="font-medium">Ambarnath West</span>
            </div>
          </div>

          <div className="flex-1 max-w-2xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-green-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search for groceries in Patil General Store..." 
              className="w-full bg-slate-100 border-none rounded-full py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full relative">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-50">
              <ShoppingBasket size={18} className="text-green-600" />
              <span>Cart</span>
            </button>
            <button className="bg-green-800 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-green-900 transition-colors">
              Login
            </button>
          </div>
        </div>
        
        {/* Sub Nav */}
        <div className="max-w-7xl mx-auto px-4 flex gap-8 text-sm font-semibold text-slate-500 py-3 border-t border-gray-50 overflow-x-auto">
          <span className="text-green-600 cursor-pointer border-b-2 border-green-600 pb-1">Produce</span>
          {['Groceries', 'Bakery', 'Organic', 'Neighborhood Favorites'].map(item => (
            <span key={item} className="hover:text-green-600 cursor-pointer whitespace-nowrap">{item}</span>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        {/* Store Banner */}
        <div className="relative h-64 rounded-[2rem] overflow-hidden shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&q=80&w=1200" 
            alt="Store Aisle" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-8">
            <div className="flex justify-between items-end w-full">
              <div className="text-white space-y-2">
                <div className="bg-orange-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                  <Star size={10} fill="currentColor" /> Neighborhood Favorite
                </div>
                <h1 className="text-4xl font-bold">Patil General Store</h1>
                <div className="flex items-center gap-4 text-sm font-medium opacity-90">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span>4.8 <span className="opacity-60">(500+ ratings)</span></span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>20 mins</span>
                  </div>
                </div>
              </div>
              <button className="bg-white text-green-800 px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-lg">
                <Heart size={18} className="text-red-500" /> Store Info
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Categories</h3>
              <nav className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                      activeCategory === cat 
                      ? 'bg-green-700 text-white shadow-lg shadow-green-100' 
                      : 'text-slate-500 hover:bg-white hover:text-green-700'
                    }`}
                  >
                    {cat}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </nav>
            </div>

            <div className="bg-green-50 rounded-2xl p-4 border border-green-100">
               <div className="flex gap-3 items-center mb-3">
                  <div className="bg-white p-2 rounded-lg text-green-600 shadow-sm">
                    <Truck size={20} />
                  </div>
                  <h4 className="font-bold text-sm text-green-900">Free Local Delivery</h4>
               </div>
               <p className="text-xs text-green-700/80 leading-relaxed mb-4">Orders above ₹500 delivered from Patil Store are free.</p>
               <img src="https://images.unsplash.com/photo-1512428559083-a400a440366a?auto=format&fit=crop&q=80&w=300" className="rounded-xl h-24 w-full object-cover opacity-60 mix-blend-multiply" alt="delivery"/>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-extrabold text-slate-800">{activeCategory}</h2>
              <div className="flex items-center gap-3">
          
                <button className="flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-600 hover:bg-white">
                  <ArrowUpDown size={16} /> Sort
                </button>
                <button className="flex items-center gap-2 border border-slate-200 px-4 py-2 rounded-lg text-sm font-bold text-slate-600 hover:bg-white">
                  <ListFilter size={16} /> Filter
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <div key={product._id} className="bg-white rounded-2xl p-3 border border-slate-100 hover:shadow-xl transition-all group cursor-pointer relative">
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-50 mb-4 relative">
                    {product.tag && (
                      <span className={`absolute top-2 left-2 ${product.tagColor} text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase z-10`}>
                        {product.tag}
                      </span>
                    )}
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                  </div>
                  
                  <div className="space-y-1 pb-2">
                    <h4 className="font-bold text-sm text-slate-800 leading-tight group-hover:text-green-700 transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">{product.weight}</p>
                    <div className="space-y-1 pb-2">
                  <h4 className="font-bold text-sm text-slate-800 leading-tight group-hover:text-green-700 transition-colors">
    {product.name}
               </h4>
                 <p className="text-xs text-slate-400 font-medium">{product.weight}</p>
                   </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-lg font-black text-slate-900">₹{product.price}</span>
                    <button 
                     onClick={() => addToCart(product)}
                     className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-all shadow-md active:scale-95"
                     >
                    <Plus size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <CartButton 
  itemCount={cart.length} 
  totalAmount={cart.reduce((sum, item) => sum + item.price * item.qty, 0)} 
/>
    </div>
  );
};

export default StoreProducts;