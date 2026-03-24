import React from 'react';
import { useSupplyChain } from '../context/SupplyChainContext';
import type { Role, Order } from '../context/SupplyChainContext';
import { 
  Package, 
  Truck, 
  Factory, 
  Store, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  MoreVertical
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { currentUser, orders, updateOrderStatus } = useSupplyChain();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ordered': return 'text-blue-600 bg-blue-50';
      case 'Raw Materials Shipped': return 'text-orange-600 bg-orange-50';
      case 'Manufacturer Received': return 'text-purple-600 bg-purple-50';
      case 'Goods Manufactured': return 'text-green-600 bg-green-50';
      case 'Distributor Shipped': return 'text-indigo-600 bg-indigo-50';
      case 'Retailer Received': return 'text-teal-600 bg-teal-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getNextAction = (order: Order) => {
    const role = currentUser?.role;
    if (order.currentRole !== role && role !== 'Admin') return null;

    switch (order.status) {
      case 'Ordered':
        return { label: 'Ship Raw Materials', nextStatus: 'Raw Materials Shipped', nextRole: 'Manufacturer' as Role };
      case 'Raw Materials Shipped':
        return { label: 'Confirm Receipt', nextStatus: 'Manufacturer Received', nextRole: 'Manufacturer' as Role };
      case 'Manufacturer Received':
        return { label: 'Start Manufacturing', nextStatus: 'Goods Manufactured', nextRole: 'Distributor' as Role };
      case 'Goods Manufactured':
        return { label: 'Ship to Distributor', nextStatus: 'Distributor Shipped', nextRole: 'Retailer' as Role };
      case 'Distributor Shipped':
        return { label: 'Confirm Delivery', nextStatus: 'Retailer Received', nextRole: 'Retailer' as Role };
      default:
        return null;
    }
  };

  const pipelineSteps = [
    { role: 'Supplier', icon: <Package size={24} />, label: 'Supplier' },
    { role: 'Manufacturer', icon: <Factory size={24} />, label: 'Manufacturer' },
    { role: 'Distributor', icon: <Truck size={24} />, label: 'Distributor' },
    { role: 'Retailer', icon: <Store size={24} />, label: 'Retailer' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Operational Dashboard</h1>
          <p className="text-gray-500">Manage and track active supply chain orders</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <Clock size={18} className="text-blue-500" />
          <span className="text-sm font-medium text-gray-600">Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </header>

      {/* Pipeline Visualization */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold mb-8 flex items-center gap-2">
          <ChevronRight className="text-blue-600" /> Supply Chain Pipeline Flow
        </h3>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-5xl mx-auto">
          {pipelineSteps.map((step, idx) => (
            <React.Fragment key={step.role}>
              <div className={`pipeline-node w-full md:w-40 border-2 ${currentUser?.role === step.role ? 'border-blue-500 bg-blue-50' : 'border-gray-100 bg-gray-50'}`}>
                <div className={`mb-2 p-3 rounded-full ${currentUser?.role === step.role ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  {step.icon}
                </div>
                <span className={`text-sm font-bold ${currentUser?.role === step.role ? 'text-blue-700' : 'text-gray-600'}`}>
                  {step.label}
                </span>
                {currentUser?.role === step.role && (
                  <span className="mt-1 px-2 py-0.5 bg-blue-100 text-blue-600 text-[10px] font-bold rounded uppercase tracking-wider">Active</span>
                )}
              </div>
              {idx < pipelineSteps.length - 1 && (
                <div className="pipeline-arrow py-4 md:py-0">
                  <ArrowRight size={32} className="hidden md:block" />
                  <ChevronRight size={32} className="md:hidden transform rotate-90" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-50 flex justify-between items-center">
          <h3 className="font-bold text-gray-900 text-lg">Active Orders</h3>
          <button className="text-gray-400 hover:text-gray-600 transition">
            <MoreVertical size={20} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Current Location</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    <Package size={48} className="mx-auto mb-4 opacity-20" />
                    No active orders found
                  </td>
                </tr>
              ) : (
                orders.map((order) => {
                  const action = getNextAction(order);
                  return (
                    <tr key={order.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">{order.id}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{order.itemName}</td>
                      <td className="px-6 py-4 text-gray-600">{order.quantity}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-600">{order.currentRole}</td>
                      <td className="px-6 py-4 text-right">
                        {action ? (
                          <button
                            onClick={() => updateOrderStatus(order.id, action.nextStatus, action.nextRole)}
                            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition flex items-center gap-2 ml-auto"
                          >
                            <CheckCircle2 size={16} /> {action.label}
                          </button>
                        ) : (
                          <span className="text-gray-400 text-sm italic">Waiting for next step</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;