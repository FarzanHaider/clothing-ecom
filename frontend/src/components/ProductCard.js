import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group" data-testid={`product-card-${product.id}`}>
      <div className="relative overflow-hidden bg-neutral-100 aspect-[3/4] mb-4">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          data-testid="product-image"
        />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-light tracking-wide" data-testid="product-name">{product.name}</h3>
        <p className="text-xs text-neutral-500 uppercase tracking-widest" data-testid="product-category">{product.category}</p>
        <p className="text-sm font-medium" data-testid="product-price">${product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
};