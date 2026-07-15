import { ShoppingBag, ShoppingCart, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ cartCount = 0 }) => {
  const navigate = useNavigate();

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b sticky top-0 bg-white z-40">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="bg-green-600 p-1.5 rounded-lg">
          <ShoppingBag className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-green-600">LocalLoom</span>
      </div>

      <div className="flex items-center gap-6 text-sm font-medium text-slate-600">
        <span className="cursor-pointer hover:text-green-600" onClick={() => navigate('/stores')}>Stores</span>
        <span className="cursor-pointer hover:text-green-600" onClick={() => navigate('/checkout')}>Checkout</span>
        <span className="cursor-pointer hover:text-green-600" onClick={() => navigate('/vendor')}>Vendor</span>
        <button
          onClick={() => navigate('/checkout')}
          className="flex items-center gap-2 text-slate-600 hover:text-green-600"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button onClick={() => navigate('/login')} className="bg-green-600 text-white px-4 py-2 rounded-full text-sm hover:bg-green-700">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;