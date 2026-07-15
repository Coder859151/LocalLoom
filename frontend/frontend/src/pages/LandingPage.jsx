import { useNavigate } from 'react-router-dom';
import React from 'react';
import { Leaf, Star, ChevronRight } from 'lucide-react';


const LocalLoomLanding = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-[#16a34a] p-1.5 rounded-lg">
            <Leaf className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-800">LocalLoom</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#" className="hover:text-[#16a34a] transition-colors">How it Works</a>
          <a href="#" className="hover:text-[#16a34a] transition-colors">Vendors</a>
          <a href="#" className="hover:text-[#16a34a] transition-colors">Our Impact</a>
          <button 
         onClick={() => navigate('/login')}
          className="bg-[#16a34a] text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-all shadow-sm">
         Sign In
           </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-8 py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full">
            <Leaf className="w-4 h-4 text-[#16a34a]" />
            <span className="text-xs font-semibold text-[#16a34a] uppercase tracking-wide">
              Now Serving Ambarnath Residents
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-[1.1] text-slate-900">
            Your Neighborhood, <br />
            <span className="text-[#16a34a] italic">Delivered.</span>
          </h1>

          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            Supporting Ambarnath's local vendors, one basket at a time. Fresh produce, 
            warm bakes, and daily essentials from the people you know and trust.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <button onClick={() => navigate('/stores')} className="bg-[#16a34a] text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg shadow-green-200 flex items-center gap-2">
            Get Started
               </button>
            <div className="text-sm">
              <p className="text-slate-400 mb-1">Already a member?</p>
              <button className="text-[#16a34a] font-bold border-b-2 border-transparent hover:border-[#16a34a] transition-all">
                Sign In
              </button>
            </div>
          </div>

          {/* Social Proof */}
          <div className="pt-4 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 overflow-hidden shadow-sm">
                  <img 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 20}`} 
                    alt="user" 
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-slate-800 flex items-center justify-center text-white text-xs font-bold shadow-sm">
                +2k
              </div>
            </div>
            <div>
              <p className="font-bold text-slate-800">2,400+ Locals Joined</p>
              <div className="flex gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Image Content */}
        <div className="flex-1 relative">
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] md:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1626073719770-0735e3a75851?auto=format&fit=crop&q=80&w=1000" 
              alt="Delivery person on scooter" 
              className="w-full h-full object-cover"
            />
            {/* Floating leaf icon box similar to screenshot */}
            <div className="absolute bottom-8 left-8 bg-white p-4 rounded-2xl shadow-xl">
               <Leaf className="text-[#16a34a] w-6 h-6" />
            </div>
          </div>
          
          {/* Subtle background glow */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-green-100/50 blur-3xl rounded-full"></div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-8 py-12 mt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
        <div>
          © 2024 LocalLoom. Supporting local growth.
        </div>
        <div className="flex gap-8 font-medium">
          <a href="#" className="hover:text-[#16a34a] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#16a34a] transition-colors">Terms</a>
          <a href="#" className="hover:text-[#16a34a] transition-colors">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default LocalLoomLanding;