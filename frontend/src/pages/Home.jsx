import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../utils/format';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getFeatured()
      .then(setFeatured)
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-r from-[#131921] via-[#232f3e] to-orange-700 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
              SUMMER SALE — Up to 40% OFF
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              India&apos;s favourite online marketplace
            </h1>
            <p className="text-gray-300 mt-4 text-lg">
              Electronics, fashion, home essentials & more. Free delivery on orders above ₹499.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-bold transition shadow-lg"
              >
                Shop Now
              </Link>
              <Link
                to="/products?category=Electronics"
                className="border-2 border-white/50 hover:bg-white/10 px-8 py-3 rounded-lg font-semibold transition"
              >
                Electronics Deals
              </Link>
            </div>
          </div>
          <div className="hidden md:grid grid-cols-2 gap-3">
            {['📱', '👟', '🏠', '💄'].map((icon, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur rounded-2xl p-8 text-center text-5xl border border-white/20"
              >
                {icon}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {CATEGORIES.filter((c) => c.name !== 'All').map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${encodeURIComponent(cat.name)}`}
              className={`${cat.color} rounded-xl p-5 text-center hover:scale-105 transition shadow-sm border border-transparent hover:border-orange-300`}
            >
              <span className="text-3xl block mb-2">{cat.icon}</span>
              <span className="text-sm font-semibold leading-tight block">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Promo banners */}
      <section className="max-w-7xl mx-auto px-4 pb-12 grid md:grid-cols-3 gap-4">
        {[
          { title: 'Free Delivery', desc: 'On orders above ₹499', bg: 'from-green-500 to-emerald-600' },
          { title: 'Easy Returns', desc: '7-day hassle-free returns', bg: 'from-blue-500 to-indigo-600' },
          { title: 'Secure Pay', desc: 'COD, UPI & Cards accepted', bg: 'from-purple-500 to-pink-600' },
        ].map((b) => (
          <div key={b.title} className={`bg-gradient-to-r ${b.bg} text-white rounded-xl p-6 shadow-md`}>
            <h3 className="font-bold text-lg">{b.title}</h3>
            <p className="text-white/90 text-sm mt-1">{b.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Today&apos;s Deals</h2>
            <Link to="/products" className="text-orange-600 font-semibold hover:underline">
              See all →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
