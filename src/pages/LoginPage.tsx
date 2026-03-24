import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSupplyChain } from '../context/SupplyChainContext';
import type { Role } from '../context/SupplyChainContext';
import { Lock, User, ShieldCheck } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [role, setRole] = useState<Role>('Supplier');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useSupplyChain();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(id, password, role);
    if (success) {
      navigate(`/${role.toLowerCase()}/dashboard`);
    } else {
      setError('Invalid ID or Password for the selected role.');
    }
  };

  const roles: Role[] = ['Admin', 'Supplier', 'Manufacturer', 'Distributor', 'Retailer'];

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="bg-white p-10 rounded-3xl shadow-xl shadow-blue-50 border border-gray-100">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900">Portal Login</h2>
          <p className="text-gray-500 mt-2">Access your supply chain dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Login Role</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:flex md:flex-wrap">
              {roles.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`px-3 py-2 text-xs font-bold rounded-lg border-2 transition-all ${role === r ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-200'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">User ID</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter your ID"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition"
                required
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-100"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-50">
          <p className="text-xs text-center text-gray-400 leading-relaxed italic">
            Note: Use the mock credentials provided in the documentation to test different role interfaces.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;