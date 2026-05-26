import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import ProductCard from '../components/ProductCard';
import CategorySidebar from '../components/CategorySidebar';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categoryCounts, setCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const category = searchParams.get('category') || 'All';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || '';

  const fetchProducts = async () => {
    setLoading(true);
    setError('');
    try {
      const [data, categories] = await Promise.all([
        api.getProducts({
          category: category === 'All' ? undefined : category,
          search: search || undefined,
          sort: sort || undefined,
        }),
        api.getCategories(),
      ]);
      setProducts(data);
      const counts = {};
      categories.forEach((c) => {
        counts[c.name] = c.count;
      });
      setCategoryCounts(counts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [category, search, sort]);

  const setCategory = (name) => {
    const p = new URLSearchParams(searchParams);
    if (name === 'All') p.delete('category');
    else p.set('category', name);
    setSearchParams(p);
  };

  const setSort = (value) => {
    const p = new URLSearchParams(searchParams);
    if (value) p.set('sort', value);
    else p.delete('sort');
    setSearchParams(p);
  };

  const title =
    search
      ? `Results for "${search}"`
      : category === 'All'
        ? 'All Products'
        : category;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <CategorySidebar
          selected={category}
          onSelect={setCategory}
          categoryCounts={categoryCounts}
        />

        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
              <p className="text-gray-500 text-sm mt-1">
                {loading ? 'Loading...' : `${products.length} products`}
              </p>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white focus:ring-2 focus:ring-orange-500 outline-none"
            >
              <option value="">Sort: Featured</option>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">
              {error}
              <button onClick={fetchProducts} className="ml-4 underline">
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" />
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border">
              <p className="text-gray-500 text-lg">No products found</p>
              <button
                onClick={() => setSearchParams({})}
                className="mt-4 text-orange-600 font-semibold hover:underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
