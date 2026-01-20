import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { ProductCard } from '../components/ProductCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedSize, setSelectedSize] = useState('all');
  const [selectedColor, setSelectedColor] = useState('all');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  useEffect(() => {
    applyFilters();
  }, [products, selectedCategory, priceRange, selectedSize, selectedColor]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
      const maxPrice = Math.max(...response.data.map(p => p.price), 1000);
      setPriceRange([0, maxPrice]);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    if (selectedSize !== 'all') {
      filtered = filtered.filter(p => p.sizes.includes(selectedSize));
    }

    if (selectedColor !== 'all') {
      filtered = filtered.filter(p => p.colors.includes(selectedColor));
    }

    setFilteredProducts(filtered);
  };

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const allColors = ['Black', 'White', 'Gray', 'Navy', 'Beige', 'Brown'];

  return (
    <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-12">
      <div className="mb-12">
        <h1 className="font-serif text-4xl md:text-6xl tracking-tight mb-4" data-testid="shop-title">Shop</h1>
        <p className="text-base leading-relaxed tracking-wide text-neutral-600" data-testid="shop-description">
          {filteredProducts.length} products
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <aside className="space-y-8" data-testid="filters-sidebar">
          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Category</h3>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="rounded-none" data-testid="category-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="men">Men</SelectItem>
                <SelectItem value="women">Women</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Price Range</h3>
            <Slider
              min={0}
              max={1000}
              step={10}
              value={priceRange}
              onValueChange={setPriceRange}
              className="mb-2"
              data-testid="price-slider"
            />
            <div className="flex justify-between text-sm text-neutral-600">
              <span data-testid="min-price">${priceRange[0]}</span>
              <span data-testid="max-price">${priceRange[1]}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Size</h3>
            <Select value={selectedSize} onValueChange={setSelectedSize}>
              <SelectTrigger className="rounded-none" data-testid="size-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="all">All Sizes</SelectItem>
                {allSizes.map(size => (
                  <SelectItem key={size} value={size}>{size}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest mb-4">Color</h3>
            <Select value={selectedColor} onValueChange={setSelectedColor}>
              <SelectTrigger className="rounded-none" data-testid="color-filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="all">All Colors</SelectItem>
                {allColors.map(color => (
                  <SelectItem key={color} value={color}>{color}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedSize('all');
              setSelectedColor('all');
              setPriceRange([0, 1000]);
            }}
            className="w-full h-10 px-6 text-xs uppercase tracking-widest border border-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300"
            data-testid="clear-filters-button"
          >
            Clear Filters
          </button>
        </aside>

        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center py-12" data-testid="loading-state">
              <p className="text-neutral-500">Loading products...</p>
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12" data-testid="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12" data-testid="no-products">
              <p className="text-neutral-500">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};