import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API}/products?featured=true`);
      setFeaturedProducts(response.data.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-2">
          <div className="relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/25312251/pexels-photo-25312251.jpeg"
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3335431/pexels-photo-3335431.jpeg"
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="font-serif text-5xl md:text-7xl tracking-tight leading-none text-white mb-8" data-testid="hero-title">
            Timeless Elegance
          </h1>
          <p className="text-base md:text-lg leading-relaxed tracking-wide text-white mb-12 max-w-xl mx-auto">
            Discover our carefully curated collection of minimalist fashion
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-white text-neutral-900 h-12 px-8 uppercase tracking-widest text-xs font-bold hover:bg-neutral-900 hover:text-white border border-white transition-all duration-300"
            data-testid="shop-now-button"
          >
            Shop Now
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-3xl md:text-5xl tracking-tight" data-testid="featured-title">Featured Collection</h2>
          <Link to="/shop" className="text-xs uppercase tracking-widest hover:text-neutral-600 transition-colors" data-testid="view-all-link">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12" data-testid="loading-state">
            <p className="text-neutral-500">Loading products...</p>
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12" data-testid="featured-products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12" data-testid="no-products">
            <p className="text-neutral-500">No featured products available</p>
          </div>
        )}
      </section>

      <section className="bg-neutral-50 py-24 md:py-32">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Link to="/shop?category=men" className="group relative overflow-hidden aspect-[4/5]" data-testid="men-category-link">
              <img
                src="https://images.pexels.com/photos/8346044/pexels-photo-8346044.jpeg"
                alt="Men's Collection"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 flex items-end p-12">
                <h3 className="font-serif text-4xl text-white">Men's Collection</h3>
              </div>
            </Link>
            <Link to="/shop?category=women" className="group relative overflow-hidden aspect-[4/5]" data-testid="women-category-link">
              <img
                src="https://images.pexels.com/photos/8479815/pexels-photo-8479815.jpeg"
                alt="Women's Collection"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 flex items-end p-12">
                <h3 className="font-serif text-4xl text-white">Women's Collection</h3>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};