import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#131921] text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div>
          <h4 className="text-white font-bold text-lg mb-3">ShopEase</h4>
          <p>Your trusted online marketplace for electronics, fashion, home & more.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Shop</h4>
          <ul className="space-y-2">
            <li><Link to="/products" className="hover:text-orange-400">All Products</Link></li>
            <li><Link to="/products?category=Electronics" className="hover:text-orange-400">Electronics</Link></li>
            <li><Link to="/products?category=Fashion" className="hover:text-orange-400">Fashion</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Account</h4>
          <ul className="space-y-2">
            <li><Link to="/orders" className="hover:text-orange-400">My Orders</Link></li>
            <li><Link to="/cart" className="hover:text-orange-400">Cart</Link></li>
            <li><Link to="/login" className="hover:text-orange-400">Login</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Support</h4>
          <ul className="space-y-2">
            <li>Free delivery on ₹499+</li>
            <li>7-day easy returns</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center py-4 text-xs">
        © {new Date().getFullYear()} ShopEase Microservices E-Commerce. Built for learning & portfolio.
      </div>
    </footer>
  );
}
