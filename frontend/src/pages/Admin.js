import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'sonner';
import { X } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'men',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    images: [''],
    stock: '',
    featured: false
  });

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        axios.get(`${API}/products`),
        axios.get(`${API}/orders`)
      ]);
      setProducts(productsRes.data);
      setOrders(ordersRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        images: formData.images.filter(img => img.trim() !== '')
      };

      if (editingProduct) {
        await axios.put(`${API}/products/${editingProduct.id}`, productData);
        toast.success('Product updated successfully');
      } else {
        await axios.post(`${API}/products`, productData);
        toast.success('Product created successfully');
      }

      setShowModal(false);
      setEditingProduct(null);
      resetForm();
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      sizes: product.sizes,
      colors: product.colors,
      images: product.images,
      stock: product.stock.toString(),
      featured: product.featured
    });
    setShowModal(true);
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API}/products/${productId}`);
      toast.success('Product deleted successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category: 'men',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'White'],
      images: [''],
      stock: '',
      featured: false
    });
  };

  if (!user || user.role !== 'admin') return null;

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <div className="flex justify-between items-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight" data-testid="admin-title">Admin Dashboard</h1>
        <button
          onClick={() => {
            setEditingProduct(null);
            resetForm();
            setShowModal(true);
          }}
          className="h-12 px-8 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
          data-testid="add-product-button"
        >
          Add Product
        </button>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-medium mb-6">Products ({products.length})</h2>
        {loading ? (
          <p className="text-neutral-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="products-grid">
            {products.map(product => (
              <div key={product.id} className="border border-neutral-200 p-4" data-testid={`product-${product.id}`}>
                <img src={product.images[0]} alt={product.name} className="w-full h-48 object-cover mb-4" />
                <h3 className="font-medium mb-2" data-testid="product-name">{product.name}</h3>
                <p className="text-sm text-neutral-600 mb-2" data-testid="product-price">${product.price.toFixed(2)}</p>
                <p className="text-xs text-neutral-500 mb-4" data-testid="product-stock">Stock: {product.stock}</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="flex-1 h-10 border border-neutral-900 text-xs uppercase tracking-widest hover:bg-neutral-900 hover:text-white transition-colors"
                    data-testid="edit-product-button"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="flex-1 h-10 border border-red-600 text-red-600 text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors"
                    data-testid="delete-product-button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-medium mb-6">Recent Orders ({orders.length})</h2>
        <div className="space-y-4" data-testid="orders-list">
          {orders.slice(0, 10).map(order => (
            <div key={order.id} className="border border-neutral-200 p-6" data-testid={`order-${order.id}`}>
              <div className="flex justify-between">
                <div>
                  <p className="font-medium" data-testid="order-id">Order #{order.id.slice(0, 8)}</p>
                  <p className="text-sm text-neutral-600" data-testid="order-user">User: {order.user_id}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium" data-testid="order-total">${order.total.toFixed(2)}</p>
                  <span className="text-xs uppercase tracking-widest" data-testid="order-status">{order.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6" data-testid="product-modal">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-medium">{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} data-testid="close-modal-button">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" data-testid="product-form">
              <div>
                <label className="block text-xs uppercase tracking-widest mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-neutral-300 px-4 py-3"
                  required
                  data-testid="name-input"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full border border-neutral-300 px-4 py-3 h-24"
                  required
                  data-testid="description-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full border border-neutral-300 px-4 py-3"
                    required
                    data-testid="price-input"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest mb-2">Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full border border-neutral-300 px-4 py-3"
                    required
                    data-testid="stock-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full border border-neutral-300 px-4 py-3"
                  data-testid="category-input"
                >
                  <option value="men">Men</option>
                  <option value="women">Women</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest mb-2">Image URL</label>
                <input
                  type="url"
                  value={formData.images[0]}
                  onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                  className="w-full border border-neutral-300 px-4 py-3"
                  required
                  data-testid="image-input"
                />
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    data-testid="featured-input"
                  />
                  <span className="text-xs uppercase tracking-widest">Featured Product</span>
                </label>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="flex-1 h-12 bg-neutral-900 text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-800 transition-colors"
                  data-testid="submit-button"
                >
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 h-12 border border-neutral-900 uppercase tracking-widest text-xs font-bold hover:bg-neutral-900 hover:text-white transition-colors"
                  data-testid="cancel-button"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};