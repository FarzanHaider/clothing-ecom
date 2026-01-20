import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { format } from 'date-fns';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(`${API}/orders`);
      setOrders(response.data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)));
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-12" data-testid="dashboard-title">My Dashboard</h1>

      <div className="mb-12">
        <h2 className="text-2xl font-medium mb-4">Account Information</h2>
        <div className="border border-neutral-200 p-6">
          <p className="mb-2" data-testid="user-name"><span className="text-neutral-600">Name:</span> {user.name}</p>
          <p data-testid="user-email"><span className="text-neutral-600">Email:</span> {user.email}</p>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-medium mb-6">Order History</h2>
        {loading ? (
          <p className="text-neutral-500" data-testid="loading-state">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="border border-neutral-200 p-12 text-center" data-testid="no-orders">
            <p className="text-neutral-500">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="orders-list">
            {orders.map(order => (
              <div key={order.id} className="border border-neutral-200 p-6" data-testid={`order-${order.id}`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-medium mb-1" data-testid="order-id">Order #{order.id.slice(0, 8)}</p>
                    <p className="text-sm text-neutral-600" data-testid="order-date">
                      {format(new Date(order.created_at), 'MMM dd, yyyy')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium mb-1" data-testid="order-total">${order.total.toFixed(2)}</p>
                    <span
                      className={`text-xs uppercase tracking-widest px-3 py-1 inline-block ${
                        order.status === 'paid'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-neutral-100 text-neutral-800'
                      }`}
                      data-testid="order-status"
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <p key={index} className="text-sm text-neutral-600" data-testid={`order-item-${index}`}>
                      {item.name} - Size: {item.size}, Color: {item.color} (x{item.quantity})
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};