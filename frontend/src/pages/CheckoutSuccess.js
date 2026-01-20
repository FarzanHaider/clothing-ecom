import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { CheckCircle2 } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [status, setStatus] = useState('checking');
  const [order, setOrder] = useState(null);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    if (!sessionId) {
      navigate('/cart');
      return;
    }
    pollPaymentStatus();
  }, [sessionId]);

  const pollPaymentStatus = async (attempts = 0) => {
    const maxAttempts = 5;
    const pollInterval = 2000;

    if (attempts >= maxAttempts) {
      setStatus('timeout');
      return;
    }

    try {
      const response = await axios.get(`${API}/checkout/status/${sessionId}`);
      
      if (response.data.payment_status === 'paid') {
        setStatus('success');
        clearCart();
        
        if (response.data.metadata?.order_id) {
          const orderResponse = await axios.get(`${API}/orders/${response.data.metadata.order_id}`);
          setOrder(orderResponse.data);
        }
        return;
      } else if (response.data.status === 'expired') {
        setStatus('expired');
        return;
      }

      setTimeout(() => pollPaymentStatus(attempts + 1), pollInterval);
    } catch (error) {
      console.error('Error checking payment status:', error);
      setStatus('error');
    }
  };

  if (status === 'checking') {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="text-center py-12" data-testid="checking-status">
          <p className="text-neutral-600">Checking payment status...</p>
        </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="text-center py-12" data-testid="success-state">
          <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">Payment Successful!</h1>
          <p className="text-neutral-600 mb-8">Thank you for your purchase.</p>
          {order && (
            <p className="text-sm text-neutral-500 mb-8" data-testid="order-id">Order ID: {order.id}</p>
          )}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="h-12 px-8 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
              data-testid="view-orders-button"
            >
              View Orders
            </button>
            <button
              onClick={() => navigate('/shop')}
              className="h-12 px-8 border border-neutral-900 uppercase tracking-widest text-xs font-bold hover:bg-neutral-900 hover:text-white transition-colors"
              data-testid="continue-shopping-button"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <div className="text-center py-12" data-testid="error-state">
        <h1 className="font-serif text-4xl mb-4">Payment Status Unknown</h1>
        <p className="text-neutral-600 mb-8">Please check your email for order confirmation or contact support.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="h-12 px-8 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
          data-testid="dashboard-button"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};