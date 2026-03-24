import React from 'react';
import { useSupplyChain } from '../context/SupplyChainContext';
import { History as HistoryIcon, Clock, User, Package, CheckCircle2 } from 'lucide-react';

const History: React.FC = () => {
  const { orders } = useSupplyChain();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Audit Trail History</h1>
        <p className="text-gray-500">Immutable ledger of all supply chain events</p>
      </header>

      {orders.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-3xl shadow-sm border border-gray-100">
          <HistoryIcon size={48} className="mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">No transaction history available</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex flex-wrap justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                    <Package size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{order.itemName}</h3>
                    <p className="text-xs font-mono text-blue-600 uppercase tracking-tighter">{order.id}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold">Quantity</p>
                    <p className="font-bold text-gray-700">{order.quantity} Units</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold">Status</p>
                    <p className="font-bold text-green-600">{order.status}</p>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <div className="relative">
                  {/* Vertical Line */}
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100"></div>

                  <div className="space-y-8">
                    {order.history.slice().reverse().map((event, idx) => (
                      <div key={event.id} className="relative pl-10">
                        {/* Dot */}
                        <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${idx === 0 ? 'bg-blue-600' : 'bg-gray-300'}`}>
                          {idx === 0 && <CheckCircle2 size={10} className="text-white" />}
                        </div>
                        
                        <div className={`p-4 rounded-2xl border ${idx === 0 ? 'bg-blue-50 border-blue-100' : 'bg-white border-gray-100'}`}>
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <div>
                              <p className={`font-bold ${idx === 0 ? 'text-blue-700' : 'text-gray-900'}`}>{event.action}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className={`flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded uppercase ${idx === 0 ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-500'}`}>
                                  <User size={12} /> {event.role}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-400 font-medium">
                              <Clock size={14} /> {event.timestamp}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;