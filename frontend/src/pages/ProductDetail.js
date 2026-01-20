import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { Minus, Plus } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API}/products/${id}`);
      setProduct(response.data);
      if (response.data.sizes?.length > 0) setSelectedSize(response.data.sizes[0]);
      if (response.data.colors?.length > 0) setSelectedColor(response.data.colors[0]);
    } catch (error) {
      console.error('Failed to fetch product:', error);
      toast.error('Product not found');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color');
      return;
    }

    try {
      await addToCart(product.id, quantity, selectedSize, selectedColor);
      toast.success('Added to cart!');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12" data-testid="loading-state">
        <p className="text-center text-neutral-500">Loading...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12" data-testid="not-found">
        <p className="text-center text-neutral-500">Product not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="aspect-square bg-neutral-100 overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
              data-testid="main-product-image"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-neutral-100 overflow-hidden border-2 ${
                    selectedImage === index ? 'border-neutral-900' : 'border-transparent'
                  }`}
                  data-testid={`thumbnail-${index}`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mb-2" data-testid="product-category">{product.category}</p>
            <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4" data-testid="product-name">{product.name}</h1>
            <p className="text-2xl font-medium" data-testid="product-price">${product.price.toFixed(2)}</p>
          </div>

          <p className="text-base leading-relaxed text-neutral-600" data-testid="product-description">{product.description}</p>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 border transition-all duration-200 ${
                    selectedSize === size
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-300 hover:border-neutral-900'
                  }`}
                  data-testid={`size-${size}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Color</h3>
            <div className="flex flex-wrap gap-2">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-6 h-12 border transition-all duration-200 ${
                    selectedColor === color
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-300 hover:border-neutral-900'
                  }`}
                  data-testid={`color-${color}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Quantity</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 border border-neutral-300 hover:border-neutral-900 transition-colors"
                data-testid="decrease-quantity"
              >
                <Minus className="w-4 h-4 mx-auto" />
              </button>
              <span className="text-lg font-medium w-12 text-center" data-testid="quantity-display">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-12 h-12 border border-neutral-300 hover:border-neutral-900 transition-colors"
                disabled={quantity >= product.stock}
                data-testid="increase-quantity"
              >
                <Plus className="w-4 h-4 mx-auto" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full h-14 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
            disabled={product.stock === 0}
            data-testid="add-to-cart-button"
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>

          <p className="text-sm text-neutral-600" data-testid="stock-info">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        </div>
      </div>
    </div>
  );
};