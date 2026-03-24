import React, { createContext, useContext, useState, useEffect } from 'react';

export type Role = 'Admin' | 'Supplier' | 'Manufacturer' | 'Distributor' | 'Retailer';

export interface OrderHistory {
  id: string;
  action: string;
  role: Role;
  timestamp: string;
}

export interface Order {
  id: string;
  itemName: string;
  quantity: number;
  status: string;
  currentRole: Role;
  history: OrderHistory[];
}

interface User {
  id: string;
  role: Role;
}

interface SupplyChainContextType {
  currentUser: User | null;
  orders: Order[];
  login: (id: string, pass: string, role: Role) => boolean;
  logout: () => void;
  createOrder: (itemName: string, quantity: number) => void;
  updateOrderStatus: (orderId: string, nextStatus: string, nextRole: Role) => void;
}

const SupplyChainContext = createContext<SupplyChainContextType | undefined>(undefined);

export const useSupplyChain = () => {
  const context = useContext(SupplyChainContext);
  if (!context) {
    throw new Error('useSupplyChain must be used within a SupplyChainProvider');
  }
  return context;
};

export const SupplyChainProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('sc_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('sc_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'ORD-001',
        itemName: 'Raw Materials Batch A',
        quantity: 500,
        status: 'Ordered',
        currentRole: 'Supplier',
        history: [
          {
            id: 'H-001',
            action: 'Order Created',
            role: 'Supplier',
            timestamp: new Date().toLocaleString()
          }
        ]
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('sc_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('sc_orders', JSON.stringify(orders));
  }, [orders]);

  const login = (id: string, pass: string, role: Role) => {
    const credentials: Record<Role, { id: string; pass: string }> = {
      Admin: { id: 'admin', pass: 'admin123' },
      Supplier: { id: 'supplier', pass: 'supply123' },
      Manufacturer: { id: 'manufacturer', pass: 'manu123' },
      Distributor: { id: 'distributor', pass: 'dist123' },
      Retailer: { id: 'retailer', pass: 'retail123' }
    };

    if (credentials[role].id === id && credentials[role].pass === pass) {
      setCurrentUser({ id, role });
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const createOrder = (itemName: string, quantity: number) => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      itemName,
      quantity,
      status: 'Ordered',
      currentRole: 'Supplier',
      history: [
        {
          id: `H-${Math.random().toString(36).substr(2, 9)}`,
          action: 'Order Created',
          role: 'Supplier',
          timestamp: new Date().toLocaleString()
        }
      ]
    };
    setOrders([...orders, newOrder]);
  };

  const updateOrderStatus = (orderId: string, nextStatus: string, nextRole: Role) => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        return {
          ...order,
          status: nextStatus,
          currentRole: nextRole,
          history: [
            ...order.history,
            {
              id: `H-${Math.random().toString(36).substr(2, 9)}`,
              action: nextStatus,
              role: currentUser?.role || 'Admin',
              timestamp: new Date().toLocaleString()
            }
          ]
        };
      }
      return order;
    }));
  };

  return (
    <SupplyChainContext.Provider value={{ currentUser, orders, login, logout, createOrder, updateOrderStatus }}>
      {children}
    </SupplyChainContext.Provider>
  );
};