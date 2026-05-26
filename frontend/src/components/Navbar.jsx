import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = e.target.search.value.trim();
    if (q) {
      navigate(`/products?search=${encodeURIComponent(q)}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#131921] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4 flex-wrap">
          <Link to="/" className="text-2xl font-bold text-orange-400 shrink-0">
            ShopEase
          </Link>

          <form onSubmit={handleSearch} className="flex-1 min-w-[200px] max-w-2xl flex">
            <input
              name="search"
              type="search"
              defaultValue={params.get('search') || ''}
              placeholder="Search products, brands..."
              className="flex-1 px-4 py-2.5 rounded-l-lg text-gray-900 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 px-5 rounded-r-lg font-medium text-sm"
            >
              Search
            </button>
          </form>

          <nav className="flex items-center gap-4 text-sm shrink-0">
            <Link to="/products" className="hover:text-orange-300 hidden sm:inline">
              All Products
            </Link>

            {isAuthenticated && (
              <>
                <Link to="/orders" className="hover:text-orange-300 hidden md:inline">
                  Orders
                </Link>
                <Link to="/cart" className="relative hover:text-orange-300 flex items-center gap-1">
                  <span className="text-lg">🛒</span>
                  <span className="hidden sm:inline">Cart</span>
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </Link>
                <span className="text-orange-200 hidden lg:inline">Hello, {user?.name?.split(' ')[0]}</span>
                <button
                  onClick={handleLogout}
                  className="border border-gray-500 hover:border-orange-400 px-3 py-1.5 rounded text-sm"
                >
                  Logout
                </button>
              </>
            )}

            {!isAuthenticated && (
              <div className="flex gap-2">
                <Link to="/login" className="hover:text-orange-300 px-2 py-1">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-orange-500 hover:bg-orange-600 px-3 py-1.5 rounded font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </nav>
        </div>
      </div>

      <div className="bg-[#232f3e] text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex gap-4 overflow-x-auto">
          {['Electronics', 'Fashion', 'Home & Kitchen', 'Sports & Fitness', 'Beauty', 'Books', 'Grocery'].map(
            (cat) => (
              <Link
                key={cat}
                to={`/products?category=${encodeURIComponent(cat)}`}
                className="whitespace-nowrap hover:text-orange-300"
              >
                {cat}
              </Link>
            )
          )}
        </div>
      </div>
    </header>
  );
}
