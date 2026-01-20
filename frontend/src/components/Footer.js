import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-32">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24 py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div>
            <h3 className="font-serif text-xl mb-6">CANCAN</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Minimalist fashion for the modern individual. Quality pieces that stand the test of time.
            </p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-3">
              <li><Link to="/shop?category=men" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Men</Link></li>
              <li><Link to="/shop?category=women" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Women</Link></li>
              <li><Link to="/shop" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">All Products</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest mb-6">Customer Care</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Contact Us</Link></li>
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Shipping Info</Link></li>
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Returns</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">About</Link></li>
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Careers</Link></li>
              <li><Link to="/" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-neutral-200 pt-12">
          <h2 className="font-serif text-[8vw] md:text-[12vw] leading-none text-neutral-200 select-none">
            CANCAN
          </h2>
        </div>
      </div>
      
      <div className="border-t border-neutral-200 py-6">
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 lg:px-24">
          <p className="text-xs text-neutral-500 text-center">
            © 2025 CANCAN. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};