import { CartProvider } from './context/CartContext';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import StoresHome from './pages/StoresHome';
import StoreProducts from './pages/StoreProducts';
import Checkout from './pages/Checkout';
import OrderTracking from './pages/OrderTracking';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/stores" element={<StoresHome />} />
          <Route path="/store/:id" element={<StoreProducts />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/tracking" element={<OrderTracking />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;