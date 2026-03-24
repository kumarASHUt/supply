import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSupplyChain } from '../context/SupplyChainContext';
import { LogOut, PlusCircle, History as HistoryIcon, LayoutDashboard } from 'lucide-react';

const Navbar: React.FC = () => {
  const { currentUser, logout } = useSupplyChain();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isLandingPage = location.pathname === '/';
  const isLoginPage = location.pathname === '/login';

  if (isLandingPage || isLoginPage) {
    return (
      <nav className="bg-white shadow-sm border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">B</div>
            BlockSupply
          </Link>
          <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors">
            Portal Login
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">B</div>
            BlockSupply
          </Link>
          
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to={`/${currentUser?.role.toLowerCase()}/dashboard`}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium ${location.pathname.includes('dashboard') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link 
              to={`/${currentUser?.role.toLowerCase()}/new-request`}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium ${location.pathname.includes('new-request') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <PlusCircle size={18} /> New Request
            </Link>
            <Link 
              to={`/${currentUser?.role.toLowerCase()}/history`}
              className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium ${location.pathname.includes('history') ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <HistoryIcon size={18} /> History
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Session as</span>
            <span className="text-sm font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded uppercase">{currentUser?.role}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:bg-red-50 px-3 py-2 rounded-md text-sm font-medium transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;