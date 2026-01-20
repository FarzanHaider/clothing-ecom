import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { useAuth } from '../contexts/AuthContext';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Checkout = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchOrder();
  }, [orderId, user]);

  const fetchOrder = async () => {
    try {
      const response = await axios.get(`${API}/orders/${orderId}`);
      setOrder(response.data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
      toast.error('Order not found');
      navigate('/cart');
    } finally {
      setLoading(false);
    }
  };

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const originUrl = window.location.origin;
      const response = await axios.post(`${API}/checkout/session`, {
        order_id: orderId,
        origin_url: originUrl
      });

      window.location.href = response.data.url;
    } catch (error) {
      console.error('Payment failed:', error);
      toast.error('Failed to initiate payment');
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12" data-testid="loading-state">
        <p className="text-center text-neutral-500">Loading...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12" data-testid="not-found">
        <p className="text-center text-neutral-500">Order not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-12" data-testid="checkout-title">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-medium mb-6">Order Details</h2>
          <div className="space-y-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between border-b border-neutral-200 pb-4" data-testid={`order-item-${index}`}>
                <div>
                  <p className="font-medium" data-testid="item-name">{item.name}</p>
                  <p className="text-sm text-neutral-600" data-testid="item-details">
                    Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-medium" data-testid="item-price">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-200">
            <div className="flex justify-between text-lg font-medium">
              <span>Total</span>
              <span data-testid="order-total">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div>
          <div className="border border-neutral-200 p-8">
            <h2 className="text-2xl font-medium mb-6">Payment</h2>
            <p className="text-neutral-600 mb-6">
              Click the button below to proceed to secure payment via Stripe.
            </p>
            <button
              onClick={handlePayment}
              disabled={processing}
              className="w-full h-12 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors disabled:opacity-50"
              data-testid="pay-button"
            >
              {processing ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};