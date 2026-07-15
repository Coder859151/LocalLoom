import axios from 'axios';
import { useCart } from '../context/CartContext';
import Navbar from '../components/Navbar';

import React, { useState } from 'react';
import { 
  MapPin, 
  ShoppingBasket, 
  Wallet, 
  Plus, 
  Minus, 
  ShieldCheck, 
  ArrowRight,
  Smartphone,
  Apple
} from 'lucide-react';

const CheckoutPage = () => {
  const { cart } = useCart();
  const [placing, setPlacing] = useState(false);

const handlePlaceOrder = async () => {
  setPlacing(true);
  try {
    const res = await axios.post(`${process.env.REACT_APP_API_URL}/orders`, {
      user: "6a437883faf243da0c831577",
      items: cart.map(item => ({
        name: item.name,
        price: item.price,
        qty: item.qty
      })),
      totalAmount: cart.reduce((sum, item) => sum + item.price * item.qty, 0),
      deliveryAddress: "B-402, Green Valley Apartments, Ambarnath",
      paymentMethod: "COD"
    });
    alert("Order placed successfully!");
    console.log(res.data);
  } catch (err) {
    console.log(err);
    alert("Failed to place order");
  }
  setPlacing(false);
};
  const [quantities, setQuantities] = useState({ milk: 2, onions: 1 });

  const updateQuantity = (item, delta) => {
    setQuantities(prev => ({
      ...prev,
      [item]: Math.max(0, prev[item] + delta)
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      <Navbar />
      {/* Main Content Container */}
      <div className="max-w-6xl mx-auto px-4 pt-8 pb-16">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Details */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Delivery Address */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-green-700 font-semibold">
                  <MapPin size={20} />
                  <span>Delivery Address</span>
                </div>
                <button className="text-green-700 text-sm font-medium hover:underline">Change</button>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 border-l-4 border-green-700">
                <p className="font-bold text-sm mb-1">Home</p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  B-402, Green Valley Apartments, Near Station Road, Ambarnath (E) - 421501
                </p>
              </div>
            </div>

            {/* Review Items */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-2 text-green-700 font-semibold mb-6">
                <ShoppingBasket size={20} />
                <span>Review Items (3)</span>
              </div>

              <div className="space-y-6">
                {/* Item 1 */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1563636619-e910009355bb?auto=format&fit=crop&q=80&w=100" 
                      alt="Milk" 
                      className="w-16 h-16 rounded-lg object-cover bg-gray-100"
                    />
                    <div>
                      <h4 className="font-bold text-sm">Amul Taaza Toned Milk</h4>
                      <p className="text-xs text-gray-400">500 ml • Fresh from Local Dairy</p>
                      <div className="mt-2 flex items-center gap-3">
                        <button onClick={() => updateQuantity('milk', -1)} className="p-1 border rounded-md hover:bg-gray-50"><Minus size={14} /></button>
                        <span className="text-sm font-bold w-4 text-center">{quantities.milk}</span>
                        <button onClick={() => updateQuantity('milk', 1)} className="p-1 border rounded-md bg-green-700 text-white"><Plus size={14} /></button>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-800">₹54.00</span>
                </div>

                {/* Item 2 */}
                <div className="flex items-center justify-between border-t pt-6">
                  <div className="flex gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=100" 
                      alt="Onions" 
                      className="w-16 h-16 rounded-lg object-cover bg-gray-100"
                    />
                    <div>
                      <h4 className="font-bold text-sm">Fresh Nashik Red Onions</h4>
                      <p className="text-xs text-gray-400">1 kg • Local Farm Sourced</p>
                      <div className="mt-2 flex items-center gap-3">
                        <button onClick={() => updateQuantity('onions', -1)} className="p-1 border rounded-md hover:bg-gray-50"><Minus size={14} /></button>
                        <span className="text-sm font-bold w-4 text-center">{quantities.onions}</span>
                        <button onClick={() => updateQuantity('onions', 1)} className="p-1 border rounded-md bg-green-700 text-white"><Plus size={14} /></button>
                      </div>
                    </div>
                  </div>
                  <span className="font-bold text-gray-800">₹42.00</span>
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center gap-2 text-green-700 font-semibold mb-6">
                <Wallet size={20} />
                <span>Payment Method</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border-2 border-green-700 rounded-xl p-4 flex items-center gap-4 bg-green-50/30">
                  <div className="w-5 h-5 rounded-full border-4 border-green-700 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-700"></div>
                  </div>
                  <div>
                    <p className="font-bold text-sm">UPI / GPay / PhonePe</p>
                    <p className="text-xs text-green-600 font-medium">Instant 5% Cashback</p>
                  </div>
                </div>
                <div className="border border-gray-200 rounded-xl p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                  <div>
                    <p className="font-bold text-sm">Cash on Delivery</p>
                    <p className="text-xs text-gray-400">Pay when you receive</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bill Details */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold mb-4">Bill Details</h3>
              <div className="space-y-3 text-sm text-gray-600 mb-4">
                <div className="flex justify-between">
                  <span>Item Total</span>
                  <span className="text-gray-900 font-medium">₹96.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="text-green-600 font-bold uppercase text-xs">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Packaging Charges</span>
                  <span className="text-gray-900 font-medium">₹4.00</span>
                </div>
                <div className="flex justify-between bg-green-50 p-2 rounded-lg text-green-700 text-xs font-semibold">
                  <span>Promo: NEIGHBORHOOD10</span>
                  <span>-₹10.00</span>
                </div>
              </div>

              <div className="border-t border-dashed pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">To Pay</p>
                    <p className="text-2xl font-black text-gray-900">₹90.00</p>
                  </div>
                  <div className="bg-orange-100 text-orange-700 text-[10px] font-black px-2 py-1 rounded">
                    SAVE ₹10
                  </div>
                </div>
              </div>

             <button 
             onClick={handlePlaceOrder}
             disabled={placing}
             className="w-full bg-[#14532d] hover:bg-[#166534] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
         { placing ? "Placing Order..." : "Place Order"} <ArrowRight size={18} />
           </button>
            </div>

            {/* Safety Badge */}
            <div className="bg-gray-100/60 rounded-xl p-4 flex gap-3 items-start">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                <ShieldCheck className="text-green-700" size={20} />
              </div>
              <div className="text-[11px] leading-tight">
                <p className="font-bold text-gray-800 mb-1">100% Safety Assured</p>
                <p className="text-gray-500">Your neighborhood store ensures contactless delivery with peak hygiene standards.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Area */}
      <footer className="bg-zinc-900 text-white pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-800 pb-12 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="text-green-500" size={24} />
              <span className="text-xl font-bold tracking-tight">Ambarnath</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Bringing the neighborhood market experience to your fingertips with fresh produce and lightning-fast local delivery.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">Quick Links</h4>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li><a href="#" className="hover:text-green-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-green-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">Download App</h4>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg hover:bg-white transition-colors">
                <Smartphone size={20} />
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60">GET IT ON</p>
                  <p className="font-bold text-sm">Google Play</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-3 bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg hover:bg-white transition-colors">
                <Apple size={20} />
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60">DOWNLOAD ON THE</p>
                  <p className="font-bold text-sm">App Store</p>
                </div>
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-500">Newsletter</h4>
            <p className="text-sm text-zinc-400 mb-4">Subscribe for fresh deals every week.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-zinc-800 border-none rounded-lg px-4 py-2 text-sm flex-1 focus:ring-1 focus:ring-green-500 outline-none"
              />
              <button className="bg-green-700 hover:bg-green-600 px-4 py-2 rounded-lg text-sm font-bold transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="text-center text-zinc-600 text-xs">
          © 2024 LocalLoom. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPage;