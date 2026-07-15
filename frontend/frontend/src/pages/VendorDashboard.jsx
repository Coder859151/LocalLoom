import { useState, useEffect } from 'react';
import axios from 'axios';

const VendorDashboard = () => {
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [form, setForm] = useState({
    name: '', category: '', price: '', stock: '',
    weight: '', expiryDate: '', supplier: '', supplierContact: ''
  });

  useEffect(() => {
    fetchProducts();
    fetchLowStock();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
    setProducts(res.data);
  };

  const fetchLowStock = async () => {
    const res = await axios.get(`${process.env.REACT_APP_API_URL}/products/low-stock`);
    setLowStock(res.data);
  };

  const handleAdd = async () => {
    await axios.post(`${process.env.REACT_APP_API_URL}/products`, form);
    fetchProducts();
    setForm({ name: '', category: '', price: '', stock: '', weight: '', expiryDate: '', supplier: '', supplierContact: '' });
  };

  const handleDelete = async (id) => {
    await axios.delete(`${process.env.REACT_APP_API_URL}/products/${id}`);
    fetchProducts();
  };

  const handleStockUpdate = async (id, stock) => {
    await axios.put(`${process.env.REACT_APP_API_URL}/products/${id}`, { stock });
    fetchProducts();
    fetchLowStock();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-green-700 mb-8">Vendor Dashboard</h1>

      {lowStock.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8">
          <h2 className="text-red-700 font-bold mb-2">⚠️ Low Stock Alert ({lowStock.length} items)</h2>
          {lowStock.map(p => (
            <p key={p._id} className="text-red-600 text-sm">• {p.name} — only {p.stock} left</p>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
        <h2 className="text-xl font-bold mb-4">Add New Product</h2>
        <div className="grid grid-cols-2 gap-4">
          {['name', 'category', 'price', 'stock', 'weight', 'supplier', 'supplierContact'].map(field => (
            <input
              key={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={form[field]}
              onChange={e => setForm({ ...form, [field]: e.target.value })}
              className="border rounded-lg px-4 py-2 text-sm"
            />
          ))}
          <input
            type="date"
            value={form.expiryDate}
            onChange={e => setForm({ ...form, expiryDate: e.target.value })}
            className="border rounded-lg px-4 py-2 text-sm"
          />
        </div>
        <button onClick={handleAdd} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg font-bold">
          Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-4">All Products ({products.length})</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <th className="pb-2">Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Expiry</th>
              <th>Supplier</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p._id} className="border-b hover:bg-gray-50">
                <td className="py-2 font-medium">{p.name}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>
                  <input
                    type="number"
                    defaultValue={p.stock}
                    onBlur={e => handleStockUpdate(p._id, e.target.value)}
                    className="w-16 border rounded px-2 py-1 text-center"
                  />
                </td>
                <td>{p.expiryDate ? new Date(p.expiryDate).toLocaleDateString() : '—'}</td>
                <td>{p.supplier || '—'}</td>
                <td>
                  <button onClick={() => handleDelete(p._id)} className="text-red-500 font-bold">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VendorDashboard;