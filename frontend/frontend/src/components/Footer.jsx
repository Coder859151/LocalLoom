import React from 'react';
import { Leaf, Smartphone, Apple } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-16 pb-8 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: Logo & Tagline */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#16a34a] p-1.5 rounded-lg">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">LocalLoom</span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Bringing the neighborhood market experience to your fingertips with fresh produce and lightning-fast local delivery.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-zinc-300">
              <li>
                <a href="#" className="hover:text-[#16a34a] transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#16a34a] transition-colors">Store Locator</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#16a34a] transition-colors">Contact Support</a>
              </li>
              <li>
                <a href="#" className="hover:text-[#16a34a] transition-colors">Privacy Policy</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Download App */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Download App</h4>
            <div className="space-y-3">
              {/* Google Play Button */}
              <button className="w-full flex items-center gap-3 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-xl transition-all border border-zinc-700">
                <Smartphone size={24} className="text-[#16a34a]" />
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60 uppercase font-bold">Get it on</p>
                  <p className="font-bold text-sm">Google Play</p>
                </div>
              </button>
              
              {/* App Store Button */}
              <button className="w-full flex items-center gap-3 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-xl transition-all border border-zinc-700">
                <Apple size={24} className="text-[#16a34a]" />
                <div className="text-left">
                  <p className="text-[10px] leading-none opacity-60 uppercase font-bold">Download on the</p>
                  <p className="font-bold text-sm">App Store</p>
                </div>
              </button>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">Newsletter</h4>
            <p className="text-sm text-zinc-400 mb-4">Subscribe for fresh deals and neighborhood updates every week.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm flex-1 focus:ring-2 focus:ring-[#16a34a]/40 outline-none transition-all placeholder:text-zinc-600"
              />
              <button className="bg-[#16a34a] hover:bg-green-700 px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-lg shadow-green-900/20 active:scale-95">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>© 2024 LocalLoom. Supporting local growth and neighborhood farmers.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;