import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSupplyChain } from '../context/SupplyChainContext';
import { ShoppingBag, Box, Hash, Send, AlertCircle } from 'lucide-react';

const NewRequest: React.FC = () => {
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const { createOrder, currentUser } = useSupplyChain();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createOrder(itemName, quantity);
    navigate(`/${currentUser?.role.toLowerCase()}/dashboard`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <ShoppingBag size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Create New Request</h2>
            <p className="text-gray-500">Initialize a new order in the supply chain</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Item Name</label>
              <div className="relative">
                <Box className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g. Lithium Batteries"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Quantity</label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="number" 
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                  required
                />
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
            <AlertCircle className="text-blue-600 shrink-0" size={20} />
            <p className="text-sm text-blue-700 leading-relaxed">
              Upon submission, this request will be broadcasted to the blockchain. 
              The status will be initialized as <strong>"Ordered"</strong> and assigned to the <strong>Supplier</strong> role.
            </p>
          </div>

          <div className="pt-4 flex gap-4">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 bg-gray-50 text-gray-600 py-4 rounded-xl font-bold hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-[2] bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100 flex items-center justify-center gap-2"
            >
              <Send size={20} /> Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewRequest;