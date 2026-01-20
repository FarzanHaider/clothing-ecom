import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Trash2, Plus, Minus } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { useState } from 'react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Cart = () => {
  const navigate = useNavigate();
  const { cart, products, updateCartItem, removeFromCart, cartTotal } = useCart();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleQuantityChange = async (cartItem, newQuantity) => {
    if (newQuantity < 1) return;
    try {
      await updateCartItem(cartItem.id, newQuantity);
    } catch (error) {
      toast.error('Failed to update quantity');
    }
  };

  const handleRemove = async (cartItemId) => {
    try {
      await removeFromCart(cartItemId);
      toast.success('Item removed from cart');
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleCheckout = async () => {
    if (!user) {
      toast.error('Please login to checkout');
      navigate('/login');
      return;
    }

    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setLoading(true);
    try {
      const orderItems = cart.map(item => {
        const product = products[item.product_id];
        return {
          product_id: item.product_id,
          name: product?.name || 'Unknown',
          price: product?.price || 0,
          quantity: item.quantity,
          size: item.size,
          color: item.color
        };
      });

      const orderData = {
        items: orderItems,
        total: cartTotal,
        shipping_info: {
          name: user.name,
          email: user.email
        }
      };

      const orderResponse = await axios.post(`${API}/orders`, orderData);
      const orderId = orderResponse.data.id;

      navigate(`/checkout/${orderId}`);
    } catch (error) {
      console.error('Checkout failed:', error);
      toast.error('Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="text-center py-12">
          <h1 className="font-serif text-4xl mb-4">Shopping Cart</h1>
          <p className="text-neutral-600 mb-6">Please login to view your cart</p>
          <Link to="/login" className="inline-block h-12 px-8 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors leading-[3rem]" data-testid="login-link">
            Login
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
        <div className="text-center py-12" data-testid="empty-cart">
          <h1 className="font-serif text-4xl mb-4">Shopping Cart</h1>
          <p className="text-neutral-600 mb-6">Your cart is empty</p>
          <Link to="/shop" className="inline-block h-12 px-8 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors leading-[3rem]" data-testid="continue-shopping-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-12" data-testid="cart-title">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {cart.map(item => {
            const product = products[item.product_id];
            if (!product) return null;

            return (
              <div key={item.id} className="flex gap-6 border-b border-neutral-200 pb-6" data-testid={`cart-item-${item.id}`}>
                <div className="w-32 h-32 bg-neutral-100 overflow-hidden flex-shrink-0">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" data-testid="cart-item-image" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-medium mb-1" data-testid="cart-item-name">{product.name}</h3>
                  <p className="text-sm text-neutral-600 mb-2" data-testid="cart-item-details">
                    Size: {item.size} | Color: {item.color}
                  </p>
                  <p className="font-medium" data-testid="cart-item-price">${product.price.toFixed(2)}</p>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item, item.quantity - 1)}
                        className="w-8 h-8 border border-neutral-300 hover:border-neutral-900 transition-colors"
                        data-testid="decrease-quantity-button"
                      >
                        <Minus className="w-3 h-3 mx-auto" />
                      </button>
                      <span className="w-8 text-center" data-testid="cart-item-quantity">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item, item.quantity + 1)}
                        className="w-8 h-8 border border-neutral-300 hover:border-neutral-900 transition-colors"
                        data-testid="increase-quantity-button"
                      >
                        <Plus className="w-3 h-3 mx-auto" />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-neutral-600 hover:text-red-600 transition-colors"
                      data-testid="remove-item-button"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-medium" data-testid="cart-item-total">${(product.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-1">
          <div className="border border-neutral-200 p-8 sticky top-32">
            <h2 className="text-xl font-medium mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-neutral-600">Subtotal</span>
                <span data-testid="subtotal">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Shipping</span>
                <span data-testid="shipping">Free</span>
              </div>
              <div className="border-t border-neutral-200 pt-4 flex justify-between font-medium text-lg">
                <span>Total</span>
                <span data-testid="total">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full h-12 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors disabled:opacity-50"
              data-testid="checkout-button"
            >
              {loading ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};