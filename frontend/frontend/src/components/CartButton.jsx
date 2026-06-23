
import { ShoppingCart } from 'lucide-react';

const CartButton = ({ itemCount, totalAmount }) => {
  // Hide component if cart is empty
  if (itemCount === 0) return null;

  const handleCheckout = () => {
    // Note: Assuming window.location or a router hook like useNavigate() for navigation
    window.location.href = '/checkout';
  };

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button 
        onClick={handleCheckout}
        className="w-full bg-[#14532d] hover:bg-green-900 text-white flex items-center justify-between p-4 rounded-2xl shadow-2xl shadow-green-900/40 transition-transform active:scale-95 group"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <ShoppingCart size={24} />
            <span className="absolute -top-2 -right-2 bg-white text-[#14532d] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#14532d]">
              {itemCount}
            </span>
          </div>
          <span className="font-bold text-lg tracking-tight">View Cart</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-8 w-px bg-white/20 mr-2" />
          <span className="text-xl font-black">₹{totalAmount}</span>
        </div>
      </button>
    </div>
  );
};

export default CartButton;
