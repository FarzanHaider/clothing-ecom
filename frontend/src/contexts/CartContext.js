import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState({});
  const { user, token } = useAuth();

  useEffect(() => {
    if (user && token) {
      fetchCart();
    } else {
      setCart([]);
    }
  }, [user, token]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API}/cart`);
      setCart(response.data);
      
      const productIds = [...new Set(response.data.map(item => item.product_id))];
      const productPromises = productIds.map(id => 
        axios.get(`${API}/products/${id}`).catch(() => null)
      );
      const productResponses = await Promise.all(productPromises);
      const productsMap = {};
      productResponses.forEach(res => {
        if (res) productsMap[res.data.id] = res.data;
      });
      setProducts(productsMap);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    }
  };

  const addToCart = async (productId, quantity, size, color) => {
    if (!user) {
      throw new Error('Please login to add items to cart');
    }
    await axios.post(`${API}/cart`, { product_id: productId, quantity, size, color });
    await fetchCart();
  };

  const updateCartItem = async (cartItemId, quantity) => {
    await axios.put(`${API}/cart/${cartItemId}?quantity=${quantity}`);
    await fetchCart();
  };

  const removeFromCart = async (cartItemId) => {
    await axios.delete(`${API}/cart/${cartItemId}`);
    await fetchCart();
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => {
    const product = products[item.product_id];
    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, products, addToCart, updateCartItem, removeFromCart, clearCart, cartTotal, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
};