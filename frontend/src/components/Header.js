import { Link } from 'react-router-dom';
import { ShoppingCart, User, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

export const Header = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="font-serif text-2xl font-medium tracking-tight" data-testid="logo-link">
            CANCAN
          </Link>

          <nav className="hidden md:flex items-center gap-12">
            <Link to="/shop" className="text-xs uppercase tracking-widest hover:text-neutral-600 transition-colors" data-testid="shop-link">
              Shop
            </Link>
            <Link to="/shop?category=men" className="text-xs uppercase tracking-widest hover:text-neutral-600 transition-colors" data-testid="men-link">
              Men
            </Link>
            <Link to="/shop?category=women" className="text-xs uppercase tracking-widest hover:text-neutral-600 transition-colors" data-testid="women-link">
              Women
            </Link>
          </nav>

          <div className="flex items-center gap-6">
            <Link to="/cart" className="relative" data-testid="cart-link">
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-neutral-900 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="cart-count">
                  {cart.length}
                </span>
              )}
            </Link>
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2" data-testid="user-menu-button">
                  <User className="w-5 h-5" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white border border-neutral-200 rounded-none shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <Link to="/dashboard" className="block px-4 py-3 text-sm hover:bg-neutral-50" data-testid="dashboard-link">
                    Dashboard
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-3 text-sm hover:bg-neutral-50" data-testid="admin-link">
                      Admin
                    </Link>
                  )}
                  <button onClick={logout} className="w-full text-left px-4 py-3 text-sm hover:bg-neutral-50" data-testid="logout-button">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="text-xs uppercase tracking-widest" data-testid="login-link">
                Login
              </Link>
            )}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-button">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-neutral-200" data-testid="mobile-menu">
            <Link to="/shop" className="block py-3 text-xs uppercase tracking-widest" data-testid="mobile-shop-link">
              Shop
            </Link>
            <Link to="/shop?category=men" className="block py-3 text-xs uppercase tracking-widest" data-testid="mobile-men-link">
              Men
            </Link>
            <Link to="/shop?category=women" className="block py-3 text-xs uppercase tracking-widest" data-testid="mobile-women-link">
              Women
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
};