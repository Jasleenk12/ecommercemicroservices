import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice, discountPercent } from '../utils/format';
import StarRating from '../components/StarRating';

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { refreshCart } = useCart();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api
      .getProduct(id)
      .then(setProduct)
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    if (!isAuthenticated) {
      setMessage('Please login to add to cart');
      return;
    }
    setAdding(true);
    try {
      await api.addToCart({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: qty,
      });
      await refreshCart();
      setMessage('Added to cart successfully!');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-24">
        <p className="text-gray-500">Product not found</p>
        <Link to="/products" className="text-orange-600 mt-4 inline-block">
          ← Back to products
        </Link>
      </div>
    );
  }

  const discount = discountPercent(product.price, product.originalPrice);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-orange-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to={`/products?category=${encodeURIComponent(product.category)}`} className="hover:text-orange-600">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="bg-white rounded-2xl shadow-lg border overflow-hidden grid md:grid-cols-2 gap-0">
        <div className="relative bg-gray-50 p-6">
          {discount > 0 && (
            <span className="absolute top-4 left-4 bg-red-500 text-white font-bold px-3 py-1 rounded z-10">
              {discount}% OFF
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full max-h-[480px] object-contain rounded-lg"
          />
        </div>

        <div className="p-8 flex flex-col">
          <p className="text-orange-600 font-semibold text-sm">{product.brand}</p>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>

          <div className="mt-3">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="text-green-600 font-semibold text-sm">Save {discount}%</span>
              </>
            )}
          </div>

          <p className="text-gray-600 mt-6 leading-relaxed">{product.description}</p>

          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            <li>✓ {product.stock > 0 ? `In stock (${product.stock} available)` : 'Out of stock'}</li>
            <li>✓ Free delivery on orders above ₹499</li>
            <li>✓ 7-day easy returns</li>
          </ul>

          {product.stock > 0 && (
            <div className="mt-6 flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Quantity:</label>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="px-4 py-2 font-semibold min-w-[3rem] text-center">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="px-4 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAdd}
              disabled={adding || product.stock === 0}
              className="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white font-bold py-3 rounded-lg transition"
            >
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>
            <Link
              to="/cart"
              className="flex-1 text-center border-2 border-orange-500 text-orange-600 font-bold py-3 rounded-lg hover:bg-orange-50 transition"
            >
              Go to Cart
            </Link>
          </div>

          {message && (
            <p
              className={`mt-4 text-sm font-medium ${
                message.includes('success') ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
