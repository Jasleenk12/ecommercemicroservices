import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { api } from '../api/client';
import { formatPrice, discountPercent } from '../utils/format';
import StarRating from './StarRating';

export default function ProductCard({ product, onAdded }) {
  const { isAuthenticated } = useAuth();
  const { refreshCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');

  const discount = discountPercent(product.price, product.originalPrice);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      setToast('Login to add items');
      setTimeout(() => setToast(''), 2000);
      return;
    }

    setLoading(true);
    try {
      await api.addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1,
      });
      await refreshCart();
      setToast('Added to cart ✓');
      onAdded?.();
    } catch (err) {
      setToast(err.message);
    } finally {
      setLoading(false);
      setTimeout(() => setToast(''), 2000);
    }
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-orange-200 transition-all duration-300 flex flex-col h-full">
      <Link to={`/products/${product._id}`} className="relative block overflow-hidden">
        {discount > 0 && (
          <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x300?text=Product';
          }}
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-500 font-medium">{product.brand}</p>
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-gray-900 mt-0.5 line-clamp-2 hover:text-orange-600 transition">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xl font-bold text-gray-900">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {product.stock < 20 && (
          <p className="text-xs text-orange-600 mt-1 font-medium">Only {product.stock} left!</p>
        )}

        <button
          onClick={handleAddToCart}
          disabled={loading || product.stock === 0}
          className="mt-auto pt-4 w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-semibold py-2.5 rounded-lg text-sm transition shadow-sm"
        >
          {loading ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>

        {toast && (
          <p
            className={`text-xs mt-2 text-center font-medium ${
              toast.includes('✓') ? 'text-green-600' : 'text-red-500'
            }`}
          >
            {toast}
          </p>
        )}
      </div>
    </div>
  );
}
