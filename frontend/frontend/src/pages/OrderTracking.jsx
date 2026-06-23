import React from 'react';
import { 
  Search, 
  Bell, 
  ShoppingBasket, 
  Check, 
  Bike, 
  Phone, 
  Star, 
  Package, 
  Clock 
} from 'lucide-react';

const OrderTracking = () => {
  const trackingSteps = [
    {
      title: 'Order Received',
      time: '10:45 AM',
      status: 'completed',
      icon: <Check size={14} className="text-white" />,
    },
    {
      title: 'Packed',
      time: '11:02 AM',
      status: 'completed',
      icon: <Check size={14} className="text-white" />,
    },
    {
      title: 'On the way',
      description: 'Rider is approaching your location',
      status: 'active',
      icon: <Bike size={16} className="text-white" />,
    },
    {
      title: 'Delivered',
      description: 'Pending arrival',
      status: 'pending',
      icon: <Package size={16} className="text-gray-400" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-1">
            <div className="bg-[#16a34a] p-1 rounded-md">
              <div className="w-4 h-4 bg-white rounded-sm"></div>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">LocalLoom</span>
          </div>
          
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-[#16a34a] transition-colors">Produce</a>
            <a href="#" className="hover:text-[#16a34a] transition-colors">Groceries</a>
            <a href="#" className="hover:text-[#16a34a] transition-colors">Bakery</a>
            <a href="#" className="text-[#16a34a] border-b-2 border-[#16a34a] pb-4 -mb-4">Orders</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search fresh items..." 
              className="bg-gray-100 border-none rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:ring-2 focus:ring-green-500/20 outline-none"
            />
          </div>
          <button className="p-2 text-slate-600 hover:bg-gray-100 rounded-full transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 text-slate-600 hover:bg-gray-100 rounded-full transition-colors">
            <ShoppingBasket size={20} />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-gray-200">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" />
          </div>
        </div>
      </nav>

      {/* Content Container */}
      <main className="max-w-md mx-auto p-6 space-y-6">
        
        {/* Order Info Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
              <h2 className="text-lg font-extrabold text-slate-800">#AMB-9921-X</h2>
            </div>
            <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase">
              Active
            </span>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4">
            <div className="bg-[#15803d] p-2.5 rounded-full">
               <Clock className="text-white" size={20} />
            </div>
            <div>
              <p className="text-lg font-bold text-slate-800">8 mins</p>
              <p className="text-xs text-slate-500">Estimated arrival time</p>
            </div>
          </div>
        </div>

        {/* Tracking Status Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-slate-800 mb-6">Tracking Status</h3>
          
          <div className="relative space-y-8">
            {trackingSteps.map((step, idx) => (
              <div key={idx} className="flex gap-4 relative">
                {/* Vertical Line */}
                {idx !== trackingSteps.length - 1 && (
                  <div className={`absolute left-[13px] top-7 bottom-[-20px] w-0.5 ${
                    step.status === 'completed' ? 'bg-[#16a34a]' : 'bg-gray-200'
                  }`} />
                )}
                
                {/* Icon Circle */}
                <div className={`z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  step.status === 'completed' ? 'bg-[#16a34a]' : 
                  step.status === 'active' ? 'bg-[#16a34a] ring-4 ring-green-100' : 
                  'bg-gray-100 border-2 border-gray-200'
                }`}>
                  {step.icon}
                </div>

                {/* Text Content */}
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <h4 className={`text-sm font-bold ${
                      step.status === 'pending' ? 'text-gray-400' : 'text-slate-800'
                    }`}>
                      {step.title}
                    </h4>
                    {step.time && (
                      <span className="text-[11px] font-medium text-gray-400">{step.time}</span>
                    )}
                  </div>
                  {step.description && (
                    <p className="text-xs text-gray-500 leading-tight">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Partner Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Delivery Partner</p>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul" 
                  alt="Rider" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-slate-800">Rahul Sharma</h4>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <Bike size={12} className="text-slate-400" />
                  <span>Hero Passion Pro</span>
                </div>
              </div>
            </div>
            <div className="bg-orange-50 px-2 py-1 rounded-md flex items-center gap-1">
              <Star size={12} className="text-orange-500 fill-orange-500" />
              <span className="text-xs font-bold text-orange-700">4.9</span>
            </div>
          </div>

          <button className="w-full bg-[#15803d] hover:bg-[#166534] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-100">
            <Phone size={18} fill="currentColor" />
            Call Partner
          </button>
        </div>

      </main>
    </div>
  );
};

export default OrderTracking;