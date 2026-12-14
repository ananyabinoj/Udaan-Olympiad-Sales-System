"use client";

import React from 'react';
import api from '@/lib/api';

const AdminOrders: React.FC = () => {
  const [orders, setOrders] = React.useState<any[]>([]);
  const [products, setProducts] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [showPriceModal, setShowPriceModal] = React.useState(false);
  const [newPrice, setNewPrice] = React.useState('');
  const [targetProduct, setTargetProduct] = React.useState('Olympiad Package - Standard');

  const fetchOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (err) {
      console.error('Error fetching orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products:', err);
    }
  };

  React.useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const handleUpdatePrice = async () => {
    try {
      await api.post('/products', { name: targetProduct, price: Number(newPrice) });
      alert('Pricing updated successfully!');
      setShowPriceModal(false);
      fetchProducts();
    } catch (err) {
      alert('Failed to update pricing');
    }
  };

  const statusColors: any = {
    'Delivered': 'bg-emerald-50 text-emerald-700 border-emerald-100',
    'Shipped': 'bg-blue-50 text-brand-blue border-blue-100',
    'Pending': 'bg-amber-50 text-brand-gold border-amber-100',
    'Cancelled': 'bg-rose-50 text-rose-700 border-rose-100',
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Sales Inventory</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Real-time order fulfillment & history</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowPriceModal(true)}
            className="bg-brand-gold text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-brand-gold/20 active:scale-95 transition-all"
          >
            Manage Pricing
          </button>
          <button className="bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">
            Export Dataset
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Transaction</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Destination</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Valuation</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Fulfillment</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Representative</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center font-bold text-slate-400">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={5} className="px-8 py-10 text-center font-bold text-slate-400">No transactions recorded yet.</td></tr>
              ) : orders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/30 transition-colors">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-black text-brand-blue tracking-tight">ORD-{order._id.slice(-4).toUpperCase()}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mt-0.5">{new Date(order.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-800">{order.schoolId?.name || 'Academic Institution'}</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-black text-slate-800">₹{order.totalAmount?.toLocaleString()}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-0.5">{order.items?.reduce((acc: number, p: any) => acc + p.quantity, 0) || 0} Units</div>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${statusColors[order.status] || statusColors['Pending']}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <div className="text-sm font-bold text-slate-600 whitespace-nowrap">{order.employeeId?.name || 'Sales Officer'}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showPriceModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-black text-slate-800 mb-2">Configure Plan Pricing</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 border-b pb-4 border-slate-100">Adjust the standard rate for field sessions</p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">Select Active Plan</label>
                <select 
                  value={targetProduct}
                  onChange={(e) => setTargetProduct(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-4 py-4 text-sm font-black outline-none focus:bg-white focus:border-brand-gold transition-all"
                >
                  <option>Olympiad Package - Standard</option>
                  <option>Premium Assessment Kit</option>
                  <option>Institutional License (Annual)</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">New Valuation Rate (₹)</label>
                <input 
                  type="number"
                  placeholder="e.g. 500"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="w-full bg-slate-50 border-2 border-transparent rounded-2xl px-4 py-4 text-sm font-black outline-none focus:bg-white focus:border-brand-gold transition-all"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setShowPriceModal(false)}
                  className="flex-1 py-4 px-6 rounded-2xl border-2 border-slate-100 text-slate-400 font-black text-xs uppercase tracking-widest active:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleUpdatePrice}
                  className="flex-1 py-4 px-6 rounded-2xl bg-brand-gold text-white font-black text-xs uppercase tracking-widest shadow-lg shadow-brand-gold/20 active:scale-95 transition-all"
                >
                  Confirm Rate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;


