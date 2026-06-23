import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, X, Leaf, Bell } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Produce', href: '#' },
    { name: 'Groceries', href: '#' },
    { name: 'Bakery', href: '#' },
    { name: 'Organic', href: '#' },
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-[#16a34a] p-1.5 rounded-lg">
              <Leaf className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-800">
              LocalLoom
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8 ml-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-[#16a34a] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side: Search, Cart, Sign In */}
          <div className="flex items-center gap-4">
            {/* Search Bar - Hidden on small mobile */}
            <div className="hidden sm:relative sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search products..."
                className="bg-slate-100 border-none rounded-full py-2 pl-10 pr-4 text-sm w-48 lg:w-64 focus:ring-2 focus:ring-[#16a34a]/20 outline-none"
              />
            </div>

            {/* Utility Icons */}
            <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-[#16a34a] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">
                3
              </span>
            </button>

            {/* CTA Button */}
            <button className="hidden md:block bg-[#16a34a] text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-green-700 transition-all shadow-md active:scale-95">
              Sign In
            </button>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 hover:text-[#16a34a] hover:bg-slate-100 focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 rounded-md text-base font-semibold text-slate-700 hover:bg-green-50 hover:text-[#16a34a]"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-gray-100">
              <button className="w-full bg-[#16a34a] text-white px-6 py-3 rounded-xl font-bold text-base hover:bg-green-700 transition-all">
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
